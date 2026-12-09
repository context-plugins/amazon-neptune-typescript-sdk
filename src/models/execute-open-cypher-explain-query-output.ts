import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteOpenCypherExplainQueryOutput = {
  /** A text blob containing the openCypher explain results. */
  results: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeOpenCypherExplainQueryOutputSchema: Schema<ExecuteOpenCypherExplainQueryOutput> =
  s.object<ExecuteOpenCypherExplainQueryOutput>(
    {
      results: s.string(),
    },
    { additionalProperties: s.json() },
  );
