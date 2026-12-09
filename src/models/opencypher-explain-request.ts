import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { explainModeSchema, type ExplainMode } from "./explain-mode.js";

export type OpencypherExplainRequest = {
  /** The openCypher query string. */
  openCypherQuery: string;
  /** The openCypher query parameters. */
  parameters?: string;
  /** The openCypher explain mode. Can be one of: static, dynamic, or details. */
  explainMode: ExplainMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const opencypherExplainRequestSchema: Schema<OpencypherExplainRequest> =
  s.object<OpencypherExplainRequest>(
    {
      openCypherQuery: s.string(),
      parameters: s.optional(s.string()),
      explainMode: explainModeSchema,
    },
    { additionalProperties: s.json() },
  );
