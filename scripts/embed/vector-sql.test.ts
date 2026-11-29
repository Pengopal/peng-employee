import { vector } from '@peng/db';
import { createTestDb } from '@peng/db/test';
import { fromBytes } from '@peng/shared';
import { describe, expect, it } from 'vite-plus/test';
import { buildVectorSql } from './vector-sql.ts';

const f32 = (xs: number[]) => new Float32Array(xs);

describe('buildVectorSql', () => {
  it('round-trips vectors as blobs through the test db', async () => {
    const db = await createTestDb();
    const { sql } = buildVectorSql('occupation', 'CA', [
      { code: 'x', vector: f32([0.5, -0.25]) },
      { code: "o'q", vector: f32([1, 0]) },
    ]);
    await db.$client.executeMultiple(sql);
    const rows = await db.select().from(vector);
    const x = rows.find((r) => r.code === 'x')!;
    expect(Array.from(fromBytes(new Uint8Array(x.data)))).toEqual([0.5, -0.25]);
    expect(rows.map((r) => r.code).sort()).toEqual(["o'q", 'x']);
  });
  it('replaces that kind and country only', async () => {
    const db = await createTestDb();
    await db.$client.executeMultiple(
      buildVectorSql('occupation', 'US', [{ code: 'u', vector: f32([1]) }]).sql,
    );
    const once = buildVectorSql('occupation', 'CA', [{ code: 'x', vector: f32([1]) }]).sql;
    await db.$client.executeMultiple(once);
    await db.$client.executeMultiple(once);
    expect((await db.select().from(vector)).map((r) => r.code).sort()).toEqual(['u', 'x']);
  });
  it('counts one row write per vector', () => {
    const items = [1, 2, 3].map((i) => ({ code: String(i), vector: f32([i]) }));
    expect(buildVectorSql('industry', '*', items).rowWrites).toBe(3);
  });
});
