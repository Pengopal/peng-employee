import { llmCache, type Db } from '@peng/db';
import { and, eq, gt } from 'drizzle-orm';

export async function cacheGet<T>(db: Db, key: string, now: Date): Promise<T | null> {
  const [row] = await db
    .select({ value: llmCache.value })
    .from(llmCache)
    .where(and(eq(llmCache.key, key), gt(llmCache.expiresAt, now.getTime())));
  return (row?.value as T | undefined) ?? null;
}

export async function cacheSet(
  db: Db,
  key: string,
  value: unknown,
  now: Date,
  ttlMs: number,
): Promise<void> {
  const expiresAt = now.getTime() + ttlMs;
  await db
    .insert(llmCache)
    .values({ key, value, expiresAt })
    .onConflictDoUpdate({ target: llmCache.key, set: { value, expiresAt } });
}
