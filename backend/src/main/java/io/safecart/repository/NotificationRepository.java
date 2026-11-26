package io.safecart.repository;

import io.safecart.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, String> {
    List<Notification> findByOrderId(String orderId);
    Optional<Notification> findByNotificationKey(String notificationKey);
    List<Notification> findByUserId(String userId);
    long countByStatus(String status);
}
