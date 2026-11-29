import { EMBEDDING_DIM, EMBEDDING_MODEL } from '@peng/shared';
import { describe, expect, it, vi } from 'vite-plus/test';
import { workersAiEmbedder } from './workers-ai.ts';

describe('workersAiEmbedder', () => {
  it('calls the shared model through the AI binding', async () => {
    const run = vi.fn(async () => ({ data: [Array(EMBEDDING_DIM).fill(0.5)] }));
    const out = await workersAiEmbedder({ run }).embed(['bakery']);
    expect(run).toHaveBeenCalledWith(EMBEDDING_MODEL, { text: ['bakery'] });
    expect(out[0]).toHaveLength(EMBEDDING_DIM);
  });
  it('hides binding error details', async () => {
    const run = vi.fn(async () => {
      throw new Error('internal: prompt was "my secret business"');
    });
    await expect(workersAiEmbedder({ run }).embed(['x'])).rejects.toThrow(/^Embedding failed$/);
  });
});
