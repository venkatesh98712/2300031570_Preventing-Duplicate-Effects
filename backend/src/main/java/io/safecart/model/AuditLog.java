package io.safecart.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLog {
    @Id
    private String id;

    @Column(name = "execution_id")
    private String executionId;

    @Column(name = "idempotency_key", nullable = false)
    private String idempotencyKey;

    @Column(name = "action_type", nullable = false)
    private String actionType;

    @Column(name = "was_deduplicated", nullable = false)
    private Boolean wasDeduplicated;

    @Column(columnDefinition = "TEXT")
    private String details; // JSON string matching JSONB column

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }
}
