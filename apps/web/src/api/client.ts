/**
 * The browser's only way to talk to the API. Every response is checked against the shared schema, so the
 * pages never see a shape the contract does not allow.
 */
import {
  IndustryMatchResponseSchema,
  PlaceSchema,
  PlanSchema,
  type CountryCode,
  type IndustryMatchRequest,
  type IndustryMatchResponse,
  type Place,
  type Plan,
  type PlanRequest,
} from '@peng/shared';
import { z } from 'zod';

/**
 * A failed call. `status` is the HTTP status, 0 when the server could not be reached, or 502 when the
 * server answered with a shape the contract does not allow. `requestId` is shown small so support can find
 * the server log line.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly requestId: string | null;

  constructor(status: number, requestId: string | null) {
    super(`API request failed (${status})`);
    this.status = status;
    this.requestId = requestId;
    this.name = 'ApiError';
  }
}

const ErrorBodySchema = z.object({ requestId: z.string().max(100) });

async function request<T>(
  path: string,
  schema: z.ZodType<T>,
  init: { method: 'GET' | 'POST'; body?: unknown },
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method: init.method,
      headers:
        init.body === undefined
          ? { Accept: 'application/json' }
          : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      credentials: 'same-origin',
    });
  } catch {
    throw new ApiError(0, null);
  }
  const headerId = res.headers.get('X-Request-Id');
  const data: unknown = await res.json().catch(() => undefined);
  if (!res.ok) {
    const body = ErrorBodySchema.safeParse(data);
    throw new ApiError(res.status, body.success ? body.data.requestId : headerId);
  }
  const parsed = schema.safeParse(data);
  if (!parsed.success) throw new ApiError(502, headerId);
  return parsed.data;
}

export const api = {
  matchIndustry: (req: IndustryMatchRequest): Promise<IndustryMatchResponse> =>
    request('/api/industry/match', IndustryMatchResponseSchema, { method: 'POST', body: req }),

  createPlan: (req: PlanRequest): Promise<Plan> =>
    request('/api/plans', PlanSchema, { method: 'POST', body: req }),

  getPlan: (id: string): Promise<Plan> =>
    request(`/api/plans/${encodeURIComponent(id)}`, PlanSchema, { method: 'GET' }),

  searchPlaces: (country: CountryCode, q: string): Promise<Place[]> =>
    request(`/api/places?${new URLSearchParams({ country, q }).toString()}`, z.array(PlaceSchema), {
      method: 'GET',
    }),
};
