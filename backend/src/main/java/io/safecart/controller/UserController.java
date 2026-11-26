package io.safecart.controller;

import io.safecart.model.User;
import io.safecart.model.UserSession;
import io.safecart.repository.UserRepository;
import io.safecart.repository.UserSessionRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
@Slf4j
@RequiredArgsConstructor
public class UserController {

    private final UserSessionRepository userSessionRepository;
    private final UserRepository userRepository;

    @PostMapping("/heartbeat")
    public ResponseEntity<Map<String, Object>> recordHeartbeat(
            @RequestBody(required = false) Map<String, String> payload,
            HttpServletRequest request) {

        String sessionToken = payload != null ? payload.get("sessionToken") : null;
        String requestedUserId = payload != null ? payload.get("userId") : null;
        String path = payload != null ? payload.get("path") : "/";
        String userAgent = payload != null && payload.containsKey("userAgent")
                ? payload.get("userAgent")
                : request.getHeader("User-Agent");

        String clientIp = request.getHeader("X-Forwarded-For");
        if (clientIp == null || clientIp.isBlank() || "unknown".equalsIgnoreCase(clientIp)) {
            clientIp = request.getRemoteAddr();
        } else if (clientIp.contains(",")) {
            clientIp = clientIp.split(",")[0].trim();
        }

        if (sessionToken == null || sessionToken.isBlank()) {
            sessionToken = "sess-" + UUID.randomUUID().toString();
        }

        // Resolve valid userId for foreign key constraint
        String effectiveUserId = null;
        if (requestedUserId != null && !requestedUserId.isBlank()) {
            if (userRepository.existsById(requestedUserId)) {
                effectiveUserId = requestedUserId;
            } else {
                Optional<User> uOpt = userRepository.findByEmail(requestedUserId);
                if (uOpt.isPresent()) {
                    effectiveUserId = uOpt.get().getId();
                }
            }
        }

        Optional<UserSession> existingSessionOpt = userSessionRepository.findBySessionToken(sessionToken);
        UserSession session;

        if (existingSessionOpt.isPresent()) {
            session = existingSessionOpt.get();
            if (effectiveUserId != null) {
                session.setUserId(effectiveUserId);
            }
            session.setLastHeartbeat(LocalDateTime.now());
            session.setIsOnline(true);
            if (userAgent != null) session.setUserAgent(userAgent);
            if (clientIp != null) session.setIpAddress(clientIp);
        } else {
            if (effectiveUserId == null) {
                List<User> allUsers = userRepository.findAll();
                effectiveUserId = !allUsers.isEmpty() ? allUsers.get(0).getId() : "usr-cust-1";
            }

            session = UserSession.builder()
                    .id("sess-id-" + UUID.randomUUID().toString().substring(0, 8))
                    .sessionToken(sessionToken)
                    .userId(effectiveUserId)
                    .ipAddress(clientIp != null ? clientIp : "127.0.0.1")
                    .userAgent(userAgent != null ? userAgent : "Mozilla/5.0")
                    .isOnline(true)
                    .lastHeartbeat(LocalDateTime.now())
                    .createdAt(LocalDateTime.now())
                    .build();
        }

        userSessionRepository.save(session);

        Map<String, Object> resp = new LinkedHashMap<>();
        resp.put("status", "ok");
        resp.put("sessionToken", sessionToken);
        resp.put("isOnline", true);
        resp.put("serverTime", LocalDateTime.now());
        resp.put("userId", session.getUserId());
        return ResponseEntity.ok(resp);
    }
}
