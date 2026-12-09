import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportTaskDetails = {
  /** The start time of the export task. */
  startTime: string;
  /** The time elapsed, in seconds, since the start time of the export task. */
  timeElapsedSeconds: number;
  /** The number of progress percentage of the export task. */
  progressPercentage: number;
  /** The number of exported vertices. */
  numVerticesWritten?: number;
  /** The number of exported edges. */
  numEdgesWritten?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskDetailsSchema: Schema<ExportTaskDetails> = s.object<ExportTaskDetails>(
  {
    startTime: s.string(),
    timeElapsedSeconds: s.int(),
    progressPercentage: s.int(),
    numVerticesWritten: s.optional(s.int()),
    numEdgesWritten: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
