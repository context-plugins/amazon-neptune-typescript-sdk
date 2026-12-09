import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dictionariesInfoSchema, type DictionariesInfo } from "./dictionaries-info.js";
import { quadsIndexesInfoSchema, type QuadsIndexesInfo } from "./quads-indexes-info.js";
import { storageMetricsSchema, type StorageMetrics } from "./storage-metrics.js";
import { undoLogsMetricsSchema, type UndoLogsMetrics } from "./undo-logs-metrics.js";

export type GetStorageOutput = {
  /** The approximate total amount of storage used by the Neptune database instance, in bytes. */
  totalStorageBytesUsed?: number;
  quads?: QuadsIndexesInfo;
  dictionaries?: DictionariesInfo;
  undoLogs?: UndoLogsMetrics;
  streams?: StorageMetrics;
  dfeStatistics?: StorageMetrics;
  schema?: StorageMetrics;
  internals?: StorageMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageOutputSchema: Schema<GetStorageOutput> = s.object<GetStorageOutput>(
  {
    totalStorageBytesUsed: s.optional(s.int()),
    quads: s.optional(s.lazy(() => quadsIndexesInfoSchema)),
    dictionaries: s.optional(s.lazy(() => dictionariesInfoSchema)),
    undoLogs: s.optional(s.lazy(() => undoLogsMetricsSchema)),
    streams: s.optional(s.lazy(() => storageMetricsSchema)),
    dfeStatistics: s.optional(s.lazy(() => storageMetricsSchema)),
    schema: s.optional(s.lazy(() => storageMetricsSchema)),
    internals: s.optional(s.lazy(() => storageMetricsSchema)),
  },
  { additionalProperties: s.json() },
);
