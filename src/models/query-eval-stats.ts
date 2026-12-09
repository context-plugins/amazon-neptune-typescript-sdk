import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryEvalStats = {
  /** Indicates how long the query waited, in milliseconds. */
  waited?: number;
  /** The number of milliseconds the query has been running so far. */
  elapsed?: number;
  /** Set to TRUE if the query was cancelled, or FALSE otherwise. */
  cancelled?: boolean;
  /** The number of subqueries in this query. */
  subqueries?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryEvalStatsSchema: Schema<QueryEvalStats> = s.object<QueryEvalStats>(
  {
    waited: s.optional(s.int()),
    elapsed: s.optional(s.int()),
    cancelled: s.optional(s.boolean()),
    subqueries: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
