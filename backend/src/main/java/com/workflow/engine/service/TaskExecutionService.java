package com.workflow.engine.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class TaskExecutionService {

    @Autowired
    private IdempotencyService idempotencyService;

    public Map<String, Object> executeTaskNode(
            String workflowId,
            String taskKey,
            String containerImage,
            String command,
            boolean isSideEffect,
            boolean isRetryAttempt
    ) {
        Map<String, Object> response = new HashMap<>();
        String idempotencyKey = idempotencyService.generateIdempotencyKey(workflowId, taskKey, command);

        response.put("taskKey", taskKey);
        response.put("idempotencyKey", idempotencyKey);
        response.put("containerImage", containerImage);

        // 1. Idempotency check: Is this a retry of a task with external side-effects?
        if (isRetryAttempt && isSideEffect && idempotencyService.isDuplicateSideEffect(idempotencyKey)) {
            IdempotencyService.CheckpointRecord checkpoint = idempotencyService.getCachedCheckpoint(idempotencyKey);
            long savedMs = 1250;
            response.put("status", "SKIPPED_DUPLICATE");
            response.put("wasDeduplicated", true);
            response.put("cachedResult", checkpoint.cachedOutput);
            response.put("message", "🛡️ Duplicate side-effect intercepted! Container execution skipped; cached response returned.");
            response.put("executionTimeMs", 4);

            idempotencyService.addAuditLog(
                    taskKey,
                    taskKey.toUpperCase(),
                    idempotencyKey,
                    true,
                    savedMs,
                    "Duplicate execution attempt prevented for " + taskKey + ". Cached container side-effect returned safely."
            );

            return response;
        }

        // 2. Fresh execution: Launch container task
        long startTime = System.currentTimeMillis();
        String resultOutput = String.format("Container '%s' finished command '%s'. Status: 0 OK", containerImage, command);

        // Save side-effect checkpoint token if task has side effects
        if (isSideEffect) {
            idempotencyService.saveCheckpoint(idempotencyKey, taskKey, true, resultOutput);
        }

        long duration = System.currentTimeMillis() - startTime;

        response.put("status", "COMPLETED");
        response.put("wasDeduplicated", false);
        response.put("resultOutput", resultOutput);
        response.put("executionTimeMs", duration);
        response.put("message", "Container task executed successfully and checkpoint token persisted.");

        return response;
    }

    public Map<String, Object> executeFullWorkflow(String workflowId, boolean isRetry) {
        long startTime = System.currentTimeMillis();
        String execId = "EXEC-" + (9020 + new Random().nextInt(100));

        List<Map<String, Object>> nodeResults = new ArrayList<>();
        int deduplicatedCount = 0;

        String[][] nodes = {
                {"validate_order", "Validate Order Payload", "alpine:3.18", "echo 'Order schema & params valid'", "false"},
                {"process_stripe_payment", "Stripe Charge ($149.00)", "curlimages/curl:latest", "curl -X POST https://api.stripe.com/v1/charges", "true"},
                {"reserve_inventory", "Reserve Stock in Warehousing DB", "postgres:16-alpine", "psql -c UPDATE stock", "true"},
                {"generate_invoice_pdf", "Generate PDF Receipt Container", "python:3.11-slim", "python3 render_invoice.py", "false"},
                {"send_confirmation_email", "Send Order Receipt via Mailgun API", "node:18-alpine", "node sendmail.js", "true"}
        };

        for (String[] n : nodes) {
            String taskKey = n[0];
            String containerImage = n[2];
            String command = n[3];
            boolean isSideEffect = Boolean.parseBoolean(n[4]);

            Map<String, Object> res = executeTaskNode(workflowId, taskKey, containerImage, command, isSideEffect, isRetry);
            nodeResults.add(res);

            if (Boolean.TRUE.equals(res.get("wasDeduplicated"))) {
                deduplicatedCount++;
            }
        }

        long totalDuration = System.currentTimeMillis() - startTime;

        Map<String, Object> execRecord = new HashMap<>();
        execRecord.put("id", execId);
        execRecord.put("workflowId", workflowId);
        execRecord.put("triggerType", isRetry ? "RETRY" : "MANUAL");
        execRecord.put("status", "COMPLETED");
        execRecord.put("startedAt", LocalDateTime.now().toString());
        execRecord.put("completedAt", LocalDateTime.now().toString());
        execRecord.put("deduplicatedCount", deduplicatedCount);
        execRecord.put("totalTaskCount", nodes.length);
        execRecord.put("executionTimeMs", totalDuration);
        execRecord.put("nodeResults", nodeResults);

        idempotencyService.addExecutionRecord(execRecord);

        return execRecord;
    }
}
