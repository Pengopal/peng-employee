/**
 * Free-tier LLM providers, all called through their OpenAI-compatible chat API.
 * Keys come only from Wrangler secrets or `.dev.vars`. See docs/llm-providers.md.
 */
export type ProviderName = 'groq' | 'gemini' | 'openrouter';

export interface Provider {
  name: ProviderName;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface LlmEnv {
  GROQ_API_KEY?: string;
  GEMINI_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  LLM_GROQ_MODEL?: string;
  LLM_GEMINI_MODEL?: string;
  LLM_OPENROUTER_MODEL?: string;
}

const CHAIN: {
  name: ProviderName;
  baseUrl: string;
  key: keyof LlmEnv;
  modelVar: keyof LlmEnv;
  defaultModel: string;
}[] = [
  {
    name: 'groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    key: 'GROQ_API_KEY',
    modelVar: 'LLM_GROQ_MODEL',
    defaultModel: 'openai/gpt-oss-120b',
  },
  {
    name: 'gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    key: 'GEMINI_API_KEY',
    modelVar: 'LLM_GEMINI_MODEL',
    defaultModel: 'gemini-flash-lite-latest',
  },
  {
    name: 'openrouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    key: 'OPENROUTER_API_KEY',
    modelVar: 'LLM_OPENROUTER_MODEL',
    defaultModel: 'openrouter/free',
  },
];

const usable = (k: string | undefined): k is string =>
  !!k && k.trim() !== '' && k.trim() !== 'replace-me';

/** The providers that have a key, in fallback order. */
export function providersFromEnv(env: LlmEnv): Provider[] {
  return CHAIN.flatMap((p) => {
    const apiKey = env[p.key];
    if (!usable(apiKey)) return [];
    const model = env[p.modelVar]?.trim() || p.defaultModel;
    return [{ name: p.name, baseUrl: p.baseUrl, apiKey: apiKey.trim(), model }];
  });
}
