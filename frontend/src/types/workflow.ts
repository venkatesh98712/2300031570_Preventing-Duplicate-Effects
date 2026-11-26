export type UserRole = 'ADMIN' | 'DEVELOPER' | 'OPERATOR' | 'VIEWER';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export type TaskStatus = 
  | 'PENDING' 
  | 'IDEMPOTENCY_CHECK' 
  | 'RUNNING' 
  | 'COMPLETED' 
  | 'SKIPPED_DUPLICATE' 
  | 'FAILED';

export interface WorkflowNode {
  id: string;
  name: string;
  containerImage: string;
  command: string;
  isSideEffect: boolean;
  idempotencyStrategy: 'STRICT_CHECKPOINT' | 'HEADER_HASH' | 'KEY_ONLY';
  dependencies: string[];
  status?: TaskStatus;
  idempotencyKey?: string;
  output?: Record<string, any>;
  logs?: string[];
  executionTimeMs?: number;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  version: number;
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  nodes: WorkflowNode[];
}

export interface WorkflowExecution {
  id: string;
  workflowId: string;
  triggerType: 'MANUAL' | 'SCHEDULED' | 'WEBHOOK' | 'RETRY';
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  startedAt: string;
  completedAt?: string;
  deduplicatedCount: number;
  totalTaskCount: number;
  tasks: WorkflowNode[];
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  taskKey: string;
  actionType: string;
  idempotencyKey: string;
  wasDeduplicated: boolean;
  savedTimeMs: number;
  details: string;
}
