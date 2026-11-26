package io.safecart.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reliability_test_runs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReliabilityTestRun {
    @Id
    private String id;

    @Column(name = "order_id", nullable = false)
    private String orderId;

    @Column(name = "requests_sent", nullable = false)
    private Integer requestsSent;

    @Column(name = "concurrency", nullable = false)
    private Integer concurrency;

    @Column(name = "orders_created", nullable = false)
    private Integer ordersCreated;

    @Column(name = "payments_created", nullable = false)
    private Integer paymentsCreated;

    @Column(name = "duplicate_prevented", nullable = false)
    private Integer duplicatePrevented;

    @Column(name = "total_duration_ms", nullable = false)
    private Long totalDurationMs;

    @Column(name = "avg_latency_ms", nullable = false)
    private Long avgLatencyMs;

    @Column(name = "p50_latency_ms", nullable = false)
    private Long p50LatencyMs;

    @Column(name = "p95_latency_ms", nullable = false)
    private Long p95LatencyMs;

    @Column(name = "p99_latency_ms", nullable = false)
    private Long p99LatencyMs;

    @Column(name = "min_latency_ms", nullable = false)
    private Long minLatencyMs;

    @Column(name = "max_latency_ms", nullable = false)
    private Long maxLatencyMs;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
