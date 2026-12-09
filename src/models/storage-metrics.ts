import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageMetrics = {
  /** Storage size in bytes. */
  sizeInBytes: number;
  /** The number of entries. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageMetricsSchema: Schema<StorageMetrics> = s.object<StorageMetrics>(
  {
    sizeInBytes: s.int(),
    count: s.int(),
  },
  { additionalProperties: s.json() },
);
