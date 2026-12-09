import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryEvalStatsSchema, type QueryEvalStats } from "./query-eval-stats.js";

export type GetOpenCypherQueryStatusOutput = {
  /** The unique ID of the query for which status is being returned. */
  queryId?: string;
  /** The openCypher query string. */
  queryString?: string;
  queryEvalStats?: QueryEvalStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenCypherQueryStatusOutputSchema: Schema<GetOpenCypherQueryStatusOutput> =
  s.object<GetOpenCypherQueryStatusOutput>(
    {
      queryId: s.optional(s.string()),
      queryString: s.optional(s.string()),
      queryEvalStats: s.optional(s.lazy(() => queryEvalStatsSchema)),
    },
    { additionalProperties: s.json() },
  );
