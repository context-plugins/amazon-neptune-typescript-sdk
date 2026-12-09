import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecuteOpenCypherQueryOutput = {
  /** The openCypherquery results. */
  results: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeOpenCypherQueryOutputSchema: Schema<ExecuteOpenCypherQueryOutput> =
  s.object<ExecuteOpenCypherQueryOutput>(
    {
      results: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
