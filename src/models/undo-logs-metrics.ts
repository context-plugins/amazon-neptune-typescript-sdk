import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UndoLogsMetrics = {
  /** The total size of the undo logs in bytes. */
  sizeInBytes: number;
  /** The number of entries in the undo log list. */
  listSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const undoLogsMetricsSchema: Schema<UndoLogsMetrics> = s.object<UndoLogsMetrics>(
  {
    sizeInBytes: s.int(),
    listSize: s.int(),
  },
  { additionalProperties: s.json() },
);
