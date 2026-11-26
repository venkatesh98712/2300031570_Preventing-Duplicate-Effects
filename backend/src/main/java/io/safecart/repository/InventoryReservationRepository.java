package io.safecart.repository;

import io.safecart.model.InventoryReservation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface InventoryReservationRepository extends JpaRepository<InventoryReservation, String> {
    List<InventoryReservation> findByOrderId(String orderId);
    Optional<InventoryReservation> findByOrderIdAndProductId(String orderId, String productId);
    long countByStatus(String status);
}
