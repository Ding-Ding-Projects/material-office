// Stand-in for "cloudflare:workers" during Node tests only.
export const env = {};
export class WorkerEntrypoint { constructor(ctx, environment) { this.ctx = ctx; this.env = environment; } }
export class DurableObject { constructor(ctx, environment) { this.ctx = ctx; this.env = environment; } }
export class WorkflowEntrypoint { constructor(ctx, environment) { this.ctx = ctx; this.env = environment; } }
export class RpcTarget {}
export function waitUntil() {}
export default { env };
