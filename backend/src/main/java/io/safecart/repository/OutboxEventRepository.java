package io.safecart.repository;

import io.safecart.model.OutboxEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OutboxEventRepository extends JpaRepository<OutboxEvent, String> {
    List<OutboxEvent> findByStatus(String status);
    List<OutboxEvent> findByAggregateTypeAndAggregateId(String aggregateType, String aggregateId);
    long countByStatus(String status);
}
