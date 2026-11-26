package io.safecart.service;

import io.safecart.dto.OrderRequest;
import io.safecart.dto.OrderResponse;
import io.safecart.model.*;
import io.safecart.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
@Slf4j
@RequiredArgsConstructor
public class IdempotencyService {

    private final OrderRepository orderRepository;
    private final IdempotencyRecordRepository idempotencyRecordRepository;
    private final AddressRepository addressRepository;
    private final PaymentRepository paymentRepository;
    private final InventoryReservationRepository inventoryReservationRepository;
    private final NotificationRepository notificationRepository;
    private final ShipmentRepository shipmentRepository;
    private final WorkflowExecutionRepository workflowExecutionRepository;
    private final AuditLogRepository auditLogRepository;
    private final OutboxEventRepository outboxEventRepository;
    private final Map<String, OrderResponse> memoryCache = new ConcurrentHashMap<>();

    @Transactional
    public OrderResponse processOrderWithIdempotency(OrderRequest request, String idempotencyKey) {
        log.info("[Idempotency Engine] Intercepted Order Request with Key: {}", idempotencyKey);

        // 1. Check Memory Cache
        if (memoryCache.containsKey(idempotencyKey)) {
            log.info("[Idempotency Engine] Memory Hit! Deduplicating request for key: {}", idempotencyKey);
            OrderResponse cached = memoryCache.get(idempotencyKey);
            cached.setIsDeduplicated(true);
            // Record deduplication audit event
            recordAuditLog(null, idempotencyKey, "ORDER_DEDUPLICATED_MEMORY", true,
                    "{\"source\":\"memory_cache\",\"cachedOrderId\":\"" + cached.getOrderId() + "\"}");
            return cached;
        }

        // 2. Check Persistent Database Checkpoints
        Optional<Order> existingOrder = orderRepository.findByIdempotencyKey(idempotencyKey);
        if (existingOrder.isPresent()) {
            Order order = existingOrder.get();
            log.info("[Idempotency Engine] Database Hit! Found existing order {} for key: {}", order.getOrderNumber(), idempotencyKey);
            OrderResponse response = OrderResponse.builder()
                    .orderId(order.getOrderNumber())
                    .status(order.getStatus())
                    .workflowId(order.getWorkflowId())
                    .idempotencyKey(idempotencyKey)
                    .isDeduplicated(true)
                    .build();
            memoryCache.put(idempotencyKey, response);
            // Record deduplication audit event
            recordAuditLog(order.getWorkflowId(), idempotencyKey, "ORDER_DEDUPLICATED_DB", true,
                    "{\"source\":\"database\",\"existingOrderNumber\":\"" + order.getOrderNumber() + "\"}");
            return response;
        }

        // 3. Save New Address
        String addressId = "addr-" + UUID.randomUUID().toString().substring(0, 8);
        Address newAddress = null;
        if (request.getAddress() != null) {
            newAddress = Address.builder()
                    .id(addressId)
                    .userId("usr-cust-1")
                    .title("Home")
                    .recipientName(request.getAddress().getRecipientName())
                    .phone(request.getAddress().getPhone())
                    .streetAddress(request.getAddress().getStreetAddress())
                    .city(request.getAddress().getCity())
                    .state(request.getAddress().getState())
                    .pincode(request.getAddress().getPincode())
                    .isDefault(true)
                    .createdAt(LocalDateTime.now())
                    .build();
            addressRepository.save(newAddress);
        } else {
            addressId = "addr-101"; // Fallback to seed address
        }

        // 4. Process New Order & Lock Idempotency Key
        String orderId = "SC-" + (10000 + (int)(Math.random() * 90000));
        String workflowId = "ecommerce-order-" + UUID.randomUUID().toString().substring(0, 6);
        String internalOrderId = UUID.randomUUID().toString();

        Order newOrder = Order.builder()
                .id(internalOrderId)
                .orderNumber(orderId)
                .userId("usr-cust-1")
                .addressId(addressId)
                .status("PROCESSING")
                .subtotal(request.getSubtotal() != null ? request.getSubtotal() : new BigDecimal("0.00"))
                .discount(request.getDiscount() != null ? request.getDiscount() : new BigDecimal("0.00"))
                .deliveryFee(request.getDeliveryFee() != null ? request.getDeliveryFee() : new BigDecimal("0.00"))
                .total(request.getTotal() != null ? request.getTotal() : new BigDecimal("0.00"))
                .paymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "MOCK")
                .idempotencyKey(idempotencyKey)
                .workflowId(workflowId)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        try {
            orderRepository.save(newOrder);

            // 5. Save Idempotency Record (checkpoint lock)
            IdempotencyRecord record = IdempotencyRecord.builder()
                    .idempotencyKey(idempotencyKey)
                    .scope("ORDERS")
                    .executionStatus("COMPLETED")
                    .requestHash(String.valueOf(request.hashCode()))
                    .responsePayload(orderId)
                    .lockedAt(LocalDateTime.now())
                    .build();
            idempotencyRecordRepository.save(record);

            // 6. Create Payment Record (idempotent via PAY- prefix key)
            String paymentIdempotencyKey = "PAY-" + idempotencyKey;
            String paymentReference = "REF-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase();
            Payment payment = Payment.builder()
                    .id(UUID.randomUUID().toString())
                    .orderId(internalOrderId)
                    .amount(newOrder.getTotal())
                    .paymentMethod(newOrder.getPaymentMethod())
                    .status("COMPLETED")
                    .idempotencyKey(paymentIdempotencyKey)
                    .paymentReference(paymentReference)
                    .createdAt(LocalDateTime.now())
                    .build();
            paymentRepository.save(payment);

            // 7. Create Inventory Reservations (one per ordered item)
            if (request.getItems() != null && !request.getItems().isEmpty()) {
                for (OrderRequest.OrderItemDto item : request.getItems()) {
                    InventoryReservation reservation = InventoryReservation.builder()
                            .id(UUID.randomUUID().toString())
                            .orderId(internalOrderId)
                            .productId(item.getProductId())
                            .quantity(item.getQuantity() != null ? item.getQuantity() : 1)
                            .status("RESERVED")
                            .createdAt(LocalDateTime.now())
                            .build();
                    inventoryReservationRepository.save(reservation);
                }
            }

            // 8. Create Notification Record (idempotent via notification key)
            String notificationKey = "NOTIF-" + idempotencyKey;
            Notification notification = Notification.builder()
                    .id(UUID.randomUUID().toString())
                    .orderId(internalOrderId)
                    .userId("usr-cust-1")
                    .type("ORDER_CONFIRMATION")
                    .target("user@example.com")
                    .message("Your order " + orderId + " has been placed successfully and is being processed.")
                    .status("SENT")
                    .notificationKey(notificationKey)
                    .createdAt(LocalDateTime.now())
                    .build();
            notificationRepository.save(notification);

            // 9. Create Shipment Record (idempotent via shipment key)
            String shipmentKey = "SHIP-" + idempotencyKey;
            String trackingNumber = "TRK-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
            Shipment shipment = Shipment.builder()
                    .id(UUID.randomUUID().toString())
                    .orderId(internalOrderId)
                    .trackingNumber(trackingNumber)
                    .carrier("SafeCart Express")
                    .status("PREPARING")
                    .shipmentKey(shipmentKey)
                    .estimatedDelivery(LocalDateTime.now().plusDays(3))
                    .createdAt(LocalDateTime.now())
                    .build();
            shipmentRepository.save(shipment);

            // 10. Create Workflow Execution Record
            long startTime = System.currentTimeMillis();
            String stepDetailsJson = buildWorkflowStepDetails(orderId, paymentReference, trackingNumber);
            long durationMs = System.currentTimeMillis() - startTime + 1200; // simulated workflow time

            WorkflowExecution workflow = WorkflowExecution.builder()
                    .id(workflowId)
                    .workflowName("order-processing")
                    .orderId(internalOrderId)
                    .status("COMPLETED")
                    .stepDetails(stepDetailsJson)
                    .totalRetries(0)
                    .durationMs(durationMs)
                    .createdAt(LocalDateTime.now())
                    .updatedAt(LocalDateTime.now())
                    .build();
            workflowExecutionRepository.save(workflow);

            // 11. Record Audit Log (new order — NOT deduplicated)
            recordAuditLog(workflowId, idempotencyKey, "ORDER_CREATED", false,
                    "{\"orderNumber\":\"" + orderId + "\",\"total\":" + newOrder.getTotal() + ",\"paymentRef\":\"" + paymentReference + "\"}");

            // 12. Publish Outbox Event for downstream consumers
            OutboxEvent outboxEvent = OutboxEvent.builder()
                    .id(UUID.randomUUID().toString())
                    .aggregateType("ORDER")
                    .aggregateId(internalOrderId)
                    .eventType("ORDER_CREATED")
                    .payload("{\"orderNumber\":\"" + orderId + "\",\"total\":" + newOrder.getTotal() +
                            ",\"paymentReference\":\"" + paymentReference + "\",\"workflowId\":\"" + workflowId + "\"}")
                    .status("PENDING")
                    .retryCount(0)
                    .createdAt(LocalDateTime.now())
                    .build();
            outboxEventRepository.save(outboxEvent);

            OrderResponse response = OrderResponse.builder()
                    .orderId(orderId)
                    .status("PROCESSING")
                    .workflowId(workflowId)
                    .idempotencyKey(idempotencyKey)
                    .isDeduplicated(false)
                    .build();

            memoryCache.put(idempotencyKey, response);
            log.info("[Idempotency Engine] Successfully processed & saved new order {} with key {} | Payment: {} | Shipment: {} | Workflow: {}",
                    orderId, idempotencyKey, paymentReference, trackingNumber, workflowId);
            return response;

        } catch (Exception ex) {
            log.warn("[Idempotency Engine] Race condition intercepted via UNIQUE constraint! Returning existing order.", ex);
            // Record deduplication audit for race condition interception
            recordAuditLog(null, idempotencyKey, "ORDER_DEDUPLICATED_RACE", true,
                    "{\"source\":\"unique_constraint\",\"exception\":\"" + ex.getClass().getSimpleName() + "\"}");

            Optional<Order> fallback = orderRepository.findByIdempotencyKey(idempotencyKey);
            if (fallback.isPresent()) {
                Order order = fallback.get();
                return OrderResponse.builder()
                        .orderId(order.getOrderNumber())
                        .status(order.getStatus())
                        .workflowId(order.getWorkflowId())
                        .idempotencyKey(idempotencyKey)
                        .isDeduplicated(true)
                        .build();
            }
            throw ex;
        }
    }

    /**
     * Records an audit log entry for every idempotency interception event.
     */
    private void recordAuditLog(String executionId, String idempotencyKey, String actionType,
                                boolean wasDeduplicated, String detailsJson) {
        try {
            AuditLog auditLog = AuditLog.builder()
                    .id(UUID.randomUUID().toString())
                    .executionId(executionId)
                    .idempotencyKey(idempotencyKey)
                    .actionType(actionType)
                    .wasDeduplicated(wasDeduplicated)
                    .details(detailsJson)
                    .createdAt(LocalDateTime.now())
                    .build();
            auditLogRepository.save(auditLog);
        } catch (Exception e) {
            log.warn("[Audit] Failed to save audit log for key {}: {}", idempotencyKey, e.getMessage());
        }
    }

    /**
     * Builds a JSON string representing the step-by-step workflow DAG for this order.
     */
    private String buildWorkflowStepDetails(String orderNumber, String paymentRef, String trackingNumber) {
        return "[" +
                "{\"step\":\"validate-order\",\"status\":\"COMPLETED\",\"duration_ms\":45,\"retries\":0}," +
                "{\"step\":\"reserve-inventory\",\"status\":\"COMPLETED\",\"duration_ms\":120,\"retries\":0}," +
                "{\"step\":\"process-payment\",\"status\":\"COMPLETED\",\"duration_ms\":380,\"retries\":0,\"paymentRef\":\"" + paymentRef + "\"}," +
                "{\"step\":\"send-notification\",\"status\":\"COMPLETED\",\"duration_ms\":95,\"retries\":0}," +
                "{\"step\":\"create-shipment\",\"status\":\"COMPLETED\",\"duration_ms\":200,\"retries\":0,\"tracking\":\"" + trackingNumber + "\"}," +
                "{\"step\":\"finalize-order\",\"status\":\"COMPLETED\",\"duration_ms\":60,\"retries\":0,\"orderNumber\":\"" + orderNumber + "\"}" +
                "]";
    }
}
