import {
  blob,
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from 'drizzle-orm/sqlite-core';

/** NAICS 2022 industries, shared by every country. */
export const industry = sqliteTable('industry', {
  code: text('code').primaryKey(),
  title: text('title').notNull(),
  definition: text('definition').notNull(),
  examples: text('examples', { mode: 'json' }).$type<string[]>().notNull(),
});

/** Occupations from each country's classification (NOC 2021, SOC 2018, SOC 2020). */
export const occupation = sqliteTable(
  'occupation',
  {
    country: text('country').notNull(),
    code: text('code').notNull(),
    title: text('title').notNull(),
    definition: text('definition').notNull(),
    exampleTitles: text('example_titles', { mode: 'json' }).$type<string[]>().notNull(),
    duties: text('duties').notNull(),
  },
  (t) => [primaryKey({ columns: [t.country, t.code] })],
);

/**
 * All wage rows for one occupation, stored as one JSON row to stay within D1's daily write limit.
 * `rows` holds `WageRow[]` from `@peng/shared`; the API validates it on read.
 */
export const wageSet = sqliteTable(
  'wage_set',
  {
    country: text('country').notNull(),
    occupationCode: text('occupation_code').notNull(),
    dataVersion: text('data_version').notNull(),
    source: text('source').notNull(),
    refPeriod: text('ref_period').notNull(),
    rows: text('rows', { mode: 'json' }).$type<unknown[]>().notNull(),
  },
  (t) => [primaryKey({ columns: [t.country, t.occupationCode] })],
);

/**
 * Places people can pick. `n` is an integer key so the FTS index's rowids stay stable
 * (SQLite can renumber the hidden rowid of tables without one on VACUUM).
 * The `place_fts` FTS5 table and its sync triggers live in a custom migration.
 */
export const place = sqliteTable(
  'place',
  {
    n: integer('n').primaryKey(),
    id: text('id').notNull(),
    country: text('country').notNull(),
    name: text('name').notNull(),
    nameNormalized: text('name_normalized').notNull(),
    regionCode: text('region_code').notNull(),
    regionName: text('region_name').notNull(),
    areaCode: text('area_code'),
    areaName: text('area_name'),
    /** Used to rank autocomplete results; null when the source has none. */
    population: integer('population'),
  },
  (t) => [
    uniqueIndex('place_id_unique').on(t.id),
    index('place_country_name').on(t.country, t.nameNormalized),
  ],
);

/** Embedding vectors as little-endian Float32 bytes. Industries use country '*'. */
export const vector = sqliteTable(
  'vector',
  {
    kind: text('kind', { enum: ['industry', 'occupation'] }).notNull(),
    country: text('country').notNull(),
    code: text('code').notNull(),
    data: blob('data', { mode: 'buffer' }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.kind, t.country, t.code] })],
);

/** Saved plans, kept 12 months. */
export const plan = sqliteTable(
  'plan',
  {
    id: text('id').primaryKey(),
    country: text('country').notNull(),
    inputs: text('inputs', { mode: 'json' }).$type<unknown>().notNull(),
    result: text('result', { mode: 'json' }).$type<unknown>().notNull(),
    provider: text('provider'),
    model: text('model'),
    dataVersion: text('data_version').notNull(),
    createdAt: integer('created_at').notNull(),
  },
  (t) => [index('plan_created_at').on(t.createdAt)],
);

export const llmCache = sqliteTable('llm_cache', {
  key: text('key').primaryKey(),
  value: text('value', { mode: 'json' }).$type<unknown>().notNull(),
  expiresAt: integer('expires_at').notNull(),
});

/** One row per LLM call: no prompts, no user text, no provider error bodies. */
export const llmCallLog = sqliteTable(
  'llm_call_log',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    kind: text('kind').notNull(),
    provider: text('provider').notNull(),
    model: text('model').notNull(),
    latencyMs: integer('latency_ms').notNull(),
    outcome: text('outcome', {
      enum: ['ok', 'rate_limited', 'error', 'timeout', 'invalid'],
    }).notNull(),
    createdAt: integer('created_at').notNull(),
  },
  (t) => [index('llm_call_log_created_at').on(t.createdAt)],
);

export const meta = sqliteTable('meta', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
