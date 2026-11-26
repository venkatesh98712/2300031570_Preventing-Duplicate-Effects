package io.safecart.repository;

import io.safecart.model.ReliabilityTestRun;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReliabilityTestRunRepository extends JpaRepository<ReliabilityTestRun, String> {
    List<ReliabilityTestRun> findAllByOrderByCreatedAtDesc();
}
