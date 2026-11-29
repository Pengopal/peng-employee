import type { Db } from '@peng/db';
import type { Embedder } from '@peng/shared';
import type { Provider } from './llm/providers.ts';

/** Everything the app needs from the outside world. `worker.ts` builds it from `env`; tests pass stubs. */
export interface AppDeps {
  db: Db;
  embedder: Embedder;
  providers: Provider[];
  dailyCap: number;
  /** Used for LLM calls. */
  fetchFn: typeof fetch;
  /** True when this IP may create another plan now. */
  rateLimit(ip: string): Promise<boolean>;
  verifyTurnstile(token: string, ip: string): Promise<boolean>;
  now(): Date;
  newId(): string;
  /** Structured operational events. Never pass user text, prompts, keys or provider bodies. */
  log(event: Record<string, unknown>): void;
}
