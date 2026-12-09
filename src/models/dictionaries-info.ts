import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageMetricsSchema, type StorageMetrics } from "./storage-metrics.js";

export type DictionariesInfo = {
  total?: StorageMetrics;
  blobs?: StorageMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dictionariesInfoSchema: Schema<DictionariesInfo> = s.object<DictionariesInfo>(
  {
    total: s.optional(s.lazy(() => storageMetricsSchema)),
    blobs: s.optional(s.lazy(() => storageMetricsSchema)),
  },
  { additionalProperties: s.json() },
);
