package com.workflow.engine.controller;

import com.workflow.engine.service.IdempotencyService;
import com.workflow.engine.service.TaskExecutionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class WorkflowController {

    @Autowired
    private TaskExecutionService taskExecutionService;

    @Autowired
    private IdempotencyService idempotencyService;

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "UP");
        status.put("engine", "Container-Native Workflow Execution Engine");
        status.put("idempotencyGuard", "ENABLED");
        return ResponseEntity.ok(status);
    }

    @GetMapping("/workflows")
    public ResponseEntity<List<Map<String, Object>>> getWorkflows() {
        List<Map<String, Object>> workflows = new ArrayList<>();

        Map<String, Object> wf1 = new HashMap<>();
        wf1.put("id", "wf-order-checkout-001");
        wf1.put("name", "Payment & Order Processing DAG");
        wf1.put("description", "Multi-step order checkout workflow with Stripe payment, inventory reservation, and containerized PDF invoice generator. Enforces strictly-once payment side-effects.");
        wf1.put("version", 1);
        wf1.put("status", "ACTIVE");

        List<Map<String, Object>> nodes = new ArrayList<>();
        
        nodes.add(createNode("validate_order", "Validate Order Payload", "alpine:3.18", "echo 'Order schema & params valid'", false, "KEY_ONLY", new String[]{}));
        nodes.add(createNode("process_stripe_payment", "Stripe Charge ($149.00)", "curlimages/curl:latest", "curl -X POST https://api.stripe.com/v1/charges -d amount=14900", true, "STRICT_CHECKPOINT", new String[]{"validate_order"}));
        nodes.add(createNode("reserve_inventory", "Reserve Stock in Warehousing DB", "postgres:16-alpine", "psql -c 'UPDATE stock SET qty = qty - 1 WHERE item_id = 4092'", true, "STRICT_CHECKPOINT", new String[]{"process_stripe_payment"}));
        nodes.add(createNode("generate_invoice_pdf", "Generate PDF Receipt Container", "python:3.11-slim", "python3 render_invoice.py --order-id=4092", false, "HEADER_HASH", new String[]{"process_stripe_payment"}));
        nodes.add(createNode("send_confirmation_email", "Send Order Receipt via Mailgun API", "node:18-alpine", "node sendmail.js --to=customer@domain.dev", true, "STRICT_CHECKPOINT", new String[]{"reserve_inventory", "generate_invoice_pdf"}));

        wf1.put("nodes", nodes);
        workflows.add(wf1);

        Map<String, Object> wf2 = new HashMap<>();
        wf2.put("id", "wf-ecommerce-sync-002");
        wf2.put("name", "E-Commerce Inventory & Accounting Sync");
        wf2.put("description", "Automated synchronization pipeline between Shopify orders and QuickBooks ledger with deduplicated API calls.");
        wf2.put("version", 2);
        wf2.put("status", "ACTIVE");
        
        List<Map<String, Object>> nodes2 = new ArrayList<>();
        nodes2.add(createNode("fetch_shopify_orders", "Fetch Orders", "node:18-alpine", "node fetch_orders.js", false, "KEY_ONLY", new String[]{}));
        nodes2.add(createNode("post_quickbooks_journal", "Post Journal Entry", "curlimages/curl:latest", "curl -X POST https://api.quickbooks.com/v3/journal", true, "STRICT_CHECKPOINT", new String[]{"fetch_shopify_orders"}));
        wf2.put("nodes", nodes2);
        workflows.add(wf2);

        return ResponseEntity.ok(workflows);
    }

    private Map<String, Object> createNode(String id, String name, String image, String cmd, boolean isSideEffect, String strategy, String[] deps) {
        Map<String, Object> node = new HashMap<>();
        node.put("id", id);
        node.put("name", name);
        node.put("containerImage", image);
        node.put("command", cmd);
        node.put("isSideEffect", isSideEffect);
        node.put("idempotencyStrategy", strategy);
        node.put("dependencies", Arrays.asList(deps));
        node.put("status", "PENDING");
        return node;
    }

    @GetMapping("/workflows/executions")
    public ResponseEntity<List<Map<String, Object>>> getExecutions() {
        return ResponseEntity.ok(idempotencyService.getExecutionHistory());
    }

    @GetMapping("/idempotency/audit-logs")
    public ResponseEntity<List<Map<String, Object>>> getAuditLogs() {
        return ResponseEntity.ok(idempotencyService.getAuditLogs());
    }

    @GetMapping("/idempotency/checkpoints")
    public ResponseEntity<Collection<IdempotencyService.CheckpointRecord>> getCheckpoints() {
        return ResponseEntity.ok(idempotencyService.getCheckpoints());
    }

    @GetMapping("/idempotency/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(idempotencyService.getStats());
    }

    @PostMapping("/workflows/execute-node")
    public ResponseEntity<Map<String, Object>> executeNode(
            @RequestParam(defaultValue = "wf-order-checkout-001") String workflowId,
            @RequestParam String taskKey,
            @RequestParam String containerImage,
            @RequestParam String command,
            @RequestParam(defaultValue = "false") boolean isSideEffect,
            @RequestParam(defaultValue = "false") boolean isRetryAttempt
    ) {
        Map<String, Object> result = taskExecutionService.executeTaskNode(
                workflowId, taskKey, containerImage, command, isSideEffect, isRetryAttempt
        );
        return ResponseEntity.ok(result);
    }

    @PostMapping("/workflows/execute-full")
    public ResponseEntity<Map<String, Object>> executeFull(
            @RequestParam(defaultValue = "wf-order-checkout-001") String workflowId,
            @RequestParam(defaultValue = "false") boolean isRetry
    ) {
        Map<String, Object> result = taskExecutionService.executeFullWorkflow(workflowId, isRetry);
        return ResponseEntity.ok(result);
    }
}
