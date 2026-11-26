package com.workflow.engine.service;

import org.springframework.stereotype.Service;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class IdempotencyService {

    // Checkpoint Store
    private final Map<String, CheckpointRecord> checkpointStore = new ConcurrentHashMap<>();
    private final List<Map<String, Object>> auditLogs = new CopyOnWriteArrayList<>();
    private final List<Map<String, Object>> executionHistory = new CopyOnWriteArrayList<>();
    private final AtomicInteger totalIntercepted = new AtomicInteger(14);
    private final AtomicLong timeSavedMs = new AtomicLong(24300);

    public IdempotencyService() {
        // Seed initial audit log data records
        seedInitialRecords();
    }

    private void seedInitialRecords() {
        Map<String, Object> log1 = new HashMap<>();
        log1.put("id", "log-881");
        log1.put("timestamp", LocalDateTime.now().minusMinutes(12).format(DateTimeFormatter.ofPattern("HH:mm:ss")));
        log1.put("taskKey", "process_stripe_payment");
        log1.put("actionType", "STRIPE_CHARGE_POST");
        log1.put("idempotencyKey", "idemp_sha256_8f3a19b02a114092");
        log1.put("wasDeduplicated", true);
        log1.put("savedTimeMs", 1450);
        log1.put("details", "Duplicate POST attempt intercepted! Returned cached 200 OK result without hitting Stripe API twice.");

        Map<String, Object> log2 = new HashMap<>();
        log2.put("id", "log-880");
        log2.put("timestamp", LocalDateTime.now().minusMinutes(45).format(DateTimeFormatter.ofPattern("HH:mm:ss")));
        log2.put("taskKey", "send_confirmation_email");
        log2.put("actionType", "MAILGUN_SEND_API");
        log2.put("idempotencyKey", "idemp_sha256_0029bcfa19a90123");
        log2.put("wasDeduplicated", true);
        log2.put("savedTimeMs", 890);
        log2.put("details", "Email dispatch deduplicated during workflow retry. Zero duplicate emails sent.");

        auditLogs.add(log1);
        auditLogs.add(log2);

        // Pre-fill seed checkpoint
        saveCheckpoint("idemp_sha256_8f3a19b02a114092", "process_stripe_payment", true, "Stripe Charge 200 OK: ch_3N9xKl2eZvKYlo2C128x");
        saveCheckpoint("idemp_sha256_0029bcfa19a90123", "send_confirmation_email", true, "Mailgun API 200 OK: msg_99182371");

        // Seed initial execution history records
        Map<String, Object> exec1 = new HashMap<>();
        exec1.put("id", "EXEC-9021");
        exec1.put("workflowId", "wf-order-checkout-001");
        exec1.put("triggerType", "MANUAL");
        exec1.put("status", "COMPLETED");
        exec1.put("startedAt", LocalDateTime.now().minusMinutes(15).toString());
        exec1.put("completedAt", LocalDateTime.now().minusMinutes(14).toString());
        exec1.put("deduplicatedCount", 2);
        exec1.put("totalTaskCount", 5);

        Map<String, Object> exec2 = new HashMap<>();
        exec2.put("id", "EXEC-9022");
        exec2.put("workflowId", "wf-order-checkout-001");
        exec2.put("triggerType", "RETRY");
        exec2.put("status", "COMPLETED");
        exec2.put("startedAt", LocalDateTime.now().minusMinutes(4).toString());
        exec2.put("completedAt", LocalDateTime.now().minusMinutes(4).toString());
        exec2.put("deduplicatedCount", 3);
        exec2.put("totalTaskCount", 5);

        executionHistory.add(exec1);
        executionHistory.add(exec2);
    }

    public static class CheckpointRecord {
        public String idempotencyKey;
        public String taskKey;
        public boolean isSideEffect;
        public String cachedOutput;
        public long executedAtTimestamp;

        public CheckpointRecord(String idempotencyKey, String taskKey, boolean isSideEffect, String cachedOutput) {
            this.idempotencyKey = idempotencyKey;
            this.taskKey = taskKey;
            this.isSideEffect = isSideEffect;
            this.cachedOutput = cachedOutput;
            this.executedAtTimestamp = System.currentTimeMillis();
        }
    }

    public String generateIdempotencyKey(String workflowId, String taskKey, String payloadSignature) {
        try {
            String rawKey = String.format("%s:%s:%s", workflowId, taskKey, payloadSignature);
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(rawKey.getBytes(StandardCharsets.UTF_8));
            return "idemp_sha256_" + HexFormat.of().formatHex(hash).substring(0, 16);
        } catch (NoSuchAlgorithmException e) {
            return "idemp_fallback_" + taskKey;
        }
    }

    public boolean isDuplicateSideEffect(String idempotencyKey) {
        return checkpointStore.containsKey(idempotencyKey);
    }

    public CheckpointRecord getCachedCheckpoint(String idempotencyKey) {
        return checkpointStore.get(idempotencyKey);
    }

    public void saveCheckpoint(String idempotencyKey, String taskKey, boolean isSideEffect, String output) {
        checkpointStore.put(idempotencyKey, new CheckpointRecord(idempotencyKey, taskKey, isSideEffect, output));
    }

    public void addAuditLog(String taskKey, String actionType, String idempotencyKey, boolean wasDeduplicated, long savedMs, String details) {
        Map<String, Object> item = new HashMap<>();
        item.put("id", "log-" + System.currentTimeMillis());
        item.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss")));
        item.put("taskKey", taskKey);
        item.put("actionType", actionType);
        item.put("idempotencyKey", idempotencyKey);
        item.put("wasDeduplicated", wasDeduplicated);
        item.put("savedTimeMs", savedMs);
        item.put("details", details);

        auditLogs.add(0, item);

        if (wasDeduplicated) {
            totalIntercepted.incrementAndGet();
            timeSavedMs.addAndGet(savedMs);
        }
    }

    public void addExecutionRecord(Map<String, Object> record) {
        executionHistory.add(0, record);
    }

    public List<Map<String, Object>> getAuditLogs() {
        return auditLogs;
    }

    public List<Map<String, Object>> getExecutionHistory() {
        return executionHistory;
    }

    public Collection<CheckpointRecord> getCheckpoints() {
        return checkpointStore.values();
    }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalSideEffectsIntercepted", totalIntercepted.get());
        stats.put("timeSavedMs", timeSavedMs.get());
        stats.put("activeCheckpointsCount", checkpointStore.size());
        stats.put("auditLogsCount", auditLogs.size());
        return stats;
    }
}
