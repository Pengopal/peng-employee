import { llmCache, llmCallLog, plan } from '@peng/db';
import { createTestDb } from '@peng/db/test';
import { describe, expect, it } from 'vite-plus/test';
import { cleanup } from './cleanup.ts';

const now = new Date('2026-11-29T03:00:00Z');
const daysAgo = (d: number) => now.getTime() - d * 86_400_000;
const planRow = (id: string, createdAt: number) => ({
  id,
  country: 'CA',
  inputs: {},
  result: {},
  dataVersion: 'v',
  createdAt,
});

describe('cleanup', () => {
  it('keeps plans younger than 365 days, drops expired cache and old call logs', async () => {
    const db = await createTestDb();
    await db.insert(plan).values([planRow('recent', daysAgo(364)), planRow('old', daysAgo(366))]);
    await db.insert(llmCache).values([
      { key: 'live', value: 1, expiresAt: now.getTime() + 1 },
      { key: 'dead', value: 1, expiresAt: now.getTime() },
    ]);
    const log = {
      kind: 'rank',
      provider: 'groq',
      model: 'm',
      latencyMs: 1,
      outcome: 'ok' as const,
    };
    await db.insert(llmCallLog).values([
      { ...log, createdAt: daysAgo(10) },
      { ...log, createdAt: daysAgo(91) },
    ]);
    await cleanup(db, now);
    expect((await db.select({ id: plan.id }).from(plan)).map((r) => r.id)).toEqual(['recent']);
    expect((await db.select({ k: llmCache.key }).from(llmCache)).map((r) => r.k)).toEqual(['live']);
    expect(await db.select().from(llmCallLog)).toHaveLength(1);
  });
});
