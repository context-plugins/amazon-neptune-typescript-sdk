import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gremlinQueryStatusSchema, type GremlinQueryStatus } from "./gremlin-query-status.js";

export type ListOpenCypherQueriesOutput = {
  /**
   * The number of queries that have been accepted but not yet completed, including queries in the
   * queue.
   */
  acceptedQueryCount?: number;
  /** The number of currently running openCypher queries. */
  runningQueryCount?: number;
  /** A list of current openCypher queries. */
  queries?: GremlinQueryStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOpenCypherQueriesOutputSchema: Schema<ListOpenCypherQueriesOutput> =
  s.object<ListOpenCypherQueriesOutput>(
    {
      acceptedQueryCount: s.optional(s.int()),
      runningQueryCount: s.optional(s.int()),
      queries: s.optional(s.array(s.lazy(() => gremlinQueryStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
