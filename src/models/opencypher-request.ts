import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpencypherRequest = {
  /** The openCypher query string to be executed. */
  openCypherQuery: string;
  /**
   * The openCypher query parameters for query execution. See Examples of openCypher parameterized
   * queries for more information.
   */
  parameters?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opencypherRequestSchema: Schema<OpencypherRequest> = s.object<OpencypherRequest>(
  {
    openCypherQuery: s.string(),
    parameters: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
