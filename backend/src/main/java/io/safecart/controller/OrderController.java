package io.safecart.controller;

import io.safecart.dto.OrderRequest;
import io.safecart.dto.OrderResponse;
import io.safecart.model.Order;
import io.safecart.repository.OrderRepository;
import io.safecart.service.IdempotencyService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
@Slf4j
@RequiredArgsConstructor
public class OrderController {

    private final IdempotencyService idempotencyService;
    private final OrderRepository orderRepository;

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @RequestBody OrderRequest request,
            @RequestHeader(value = "Idempotency-Key", required = false) String idempotencyKeyHeader) {

        String idempotencyKey = (idempotencyKeyHeader != null && !idempotencyKeyHeader.isBlank())
                ? idempotencyKeyHeader
                : "ORDER-AUTO-" + UUID.randomUUID().toString().substring(0, 8);

        log.info("[Order API] Received order creation request with Idempotency-Key: {}", idempotencyKey);

        OrderResponse response = idempotencyService.processOrderWithIdempotency(request, idempotencyKey);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable String id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> orderRepository.findByOrderNumber(id)
                        .map(ResponseEntity::ok)
                        .orElse(ResponseEntity.notFound().build()));
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(@PathVariable String id) {
        Optional<Order> orderOpt = orderRepository.findById(id)
                .or(() -> orderRepository.findByOrderNumber(id));
        
        if (orderOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Order order = orderOpt.get();
        if ("DELIVERED".equalsIgnoreCase(order.getStatus()) || "CANCELLED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.badRequest().body("Order cannot be cancelled in its current state: " + order.getStatus());
        }

        order.setStatus("CANCELLED");
        order.setUpdatedAt(java.time.LocalDateTime.now());
        orderRepository.save(order);

        return ResponseEntity.ok(order);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUserOrder(@PathVariable String id) {
        Optional<Order> orderOpt = orderRepository.findById(id)
                .or(() -> orderRepository.findByOrderNumber(id));
        
        if (orderOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Order order = orderOpt.get();
        if (!"CANCELLED".equalsIgnoreCase(order.getStatus())) {
            return ResponseEntity.badRequest().body("Only cancelled orders can be deleted by the user.");
        }
        
        orderRepository.delete(order);
        log.info("[Order API] User deleted cancelled order: {}", id);
        return ResponseEntity.noContent().build();
    }
}
