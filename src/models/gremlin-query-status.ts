import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryEvalStatsSchema, type QueryEvalStats } from "./query-eval-stats.js";

export type GremlinQueryStatus = {
  /** The ID of the Gremlin query. */
  queryId?: string;
  /** The query string of the Gremlin query. */
  queryString?: string;
  queryEvalStats?: QueryEvalStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gremlinQueryStatusSchema: Schema<GremlinQueryStatus> = s.object<GremlinQueryStatus>(
  {
    queryId: s.optional(s.string()),
    queryString: s.optional(s.string()),
    queryEvalStats: s.optional(s.lazy(() => queryEvalStatsSchema)),
  },
  { additionalProperties: s.json() },
);
