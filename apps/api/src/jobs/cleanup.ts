import { llmCache, llmCallLog, plan, type Db } from '@peng/db';
import { lt, lte } from 'drizzle-orm';

const DAY_MS = 86_400_000;
export const PLAN_RETENTION_DAYS = 365;
export const CALL_LOG_RETENTION_DAYS = 90;

/** Nightly cron: delete plans older than 12 months, expired cache rows and old call-log rows. */
export async function cleanup(db: Db, now: Date): Promise<void> {
  const t = now.getTime();
  await db.delete(plan).where(lt(plan.createdAt, t - PLAN_RETENTION_DAYS * DAY_MS));
  await db.delete(llmCache).where(lte(llmCache.expiresAt, t));
  await db.delete(llmCallLog).where(lt(llmCallLog.createdAt, t - CALL_LOG_RETENTION_DAYS * DAY_MS));
}
