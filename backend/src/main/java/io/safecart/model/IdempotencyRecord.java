package io.safecart.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "idempotency_records")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IdempotencyRecord {
    @Id
    @Column(name = "idempotency_key")
    private String idempotencyKey;

    private String scope;
    
    @Column(name = "execution_status")
    private String executionStatus; // LOCKED, COMPLETED, FAILED

    @Column(name = "request_hash")
    private String requestHash;

    @Column(name = "response_payload", columnDefinition = "TEXT")
    private String responsePayload;

    private LocalDateTime lockedAt;
    private LocalDateTime expiresAt;

    @PrePersist
    public void prePersist() {
        if (lockedAt == null) lockedAt = LocalDateTime.now();
    }
}
