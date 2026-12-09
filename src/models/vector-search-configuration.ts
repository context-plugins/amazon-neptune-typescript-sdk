import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VectorSearchConfiguration = {
  /** The number of dimensions. */
  dimension: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vectorSearchConfigurationSchema: Schema<VectorSearchConfiguration> =
  s.object<VectorSearchConfiguration>(
    {
      dimension: s.int(),
    },
    { additionalProperties: s.json() },
  );
