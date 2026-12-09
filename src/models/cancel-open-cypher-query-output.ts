import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelOpenCypherQueryOutput = {
  /** The cancellation status of the openCypher query. */
  status?: string;
  /** The cancelation payload for the openCypher query. */
  payload?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelOpenCypherQueryOutputSchema: Schema<CancelOpenCypherQueryOutput> =
  s.object<CancelOpenCypherQueryOutput>(
    {
      status: s.optional(s.string()),
      payload: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
