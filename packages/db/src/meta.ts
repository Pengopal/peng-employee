import { eq } from 'drizzle-orm';
import type { Db } from './client.ts';
import { meta } from './schema.ts';

export async function getMeta(db: Db, key: string): Promise<string | null> {
  const [row] = await db.select({ value: meta.value }).from(meta).where(eq(meta.key, key));
  return row?.value ?? null;
}

export async function setMeta(db: Db, key: string, value: string): Promise<void> {
  await db.insert(meta).values({ key, value }).onConflictDoUpdate({
    target: meta.key,
    set: { value },
  });
}
