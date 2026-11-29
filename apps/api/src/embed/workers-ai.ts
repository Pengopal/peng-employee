import { EMBEDDING_MODEL, parseEmbeddingResponse, type Embedder } from '@peng/shared';

/** The slice of the Workers AI binding we use, so tests can pass a fake. */
export interface AiBinding {
  run(model: string, input: { text: string[] }): Promise<unknown>;
}

/** Query-side embeddings through the Worker's AI binding. Errors never carry provider details. */
export function workersAiEmbedder(ai: AiBinding): Embedder {
  return {
    model: EMBEDDING_MODEL,
    async embed(texts) {
      if (texts.length === 0) return [];
      let out: unknown;
      try {
        out = await ai.run(EMBEDDING_MODEL, { text: texts });
      } catch {
        throw new Error('Embedding failed');
      }
      return parseEmbeddingResponse(out);
    },
  };
}
