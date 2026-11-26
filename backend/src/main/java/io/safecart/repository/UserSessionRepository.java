package io.safecart.repository;

import io.safecart.model.UserSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface UserSessionRepository extends JpaRepository<UserSession, String> {
    List<UserSession> findByUserId(String userId);
    Optional<UserSession> findBySessionToken(String sessionToken);
    long countByIsOnline(Boolean isOnline);

    @Query("SELECT COUNT(DISTINCT s.userId) FROM UserSession s WHERE s.lastHeartbeat >= :cutoff")
    long countDistinctOnlineUsersSince(@Param("cutoff") LocalDateTime cutoff);

    @Query("SELECT s FROM UserSession s WHERE s.lastHeartbeat >= :cutoff")
    List<UserSession> findActiveSessions(@Param("cutoff") LocalDateTime cutoff);

    List<UserSession> findAllByOrderByLastHeartbeatDesc();
}

