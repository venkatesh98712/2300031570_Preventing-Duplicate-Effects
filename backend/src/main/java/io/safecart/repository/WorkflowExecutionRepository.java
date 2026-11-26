package io.safecart.repository;

import io.safecart.model.WorkflowExecution;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface WorkflowExecutionRepository extends JpaRepository<WorkflowExecution, String> {
    Optional<WorkflowExecution> findByOrderId(String orderId);
    List<WorkflowExecution> findByStatus(String status);
    long countByStatus(String status);
    List<WorkflowExecution> findByWorkflowName(String workflowName);
}
