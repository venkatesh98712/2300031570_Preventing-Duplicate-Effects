package io.safecart.repository;

import io.safecart.model.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, String> {
    List<AuditLog> findByIdempotencyKey(String idempotencyKey);
    List<AuditLog> findByExecutionId(String executionId);
    List<AuditLog> findByActionType(String actionType);
    long countByWasDeduplicated(Boolean wasDeduplicated);
    long countByActionType(String actionType);
    List<AuditLog> findAllByOrderByCreatedAtDesc();
}

