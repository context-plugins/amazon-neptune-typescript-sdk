import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSummarySchema, type ExportTaskSummary } from "./export-task-summary.js";

export type ListExportTasksOutput = {
  /** The requested list of export tasks. */
  tasks: ExportTaskSummary[];
  /** Pagination token used to paginate output. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportTasksOutputSchema: Schema<ListExportTasksOutput> = s.object<ListExportTasksOutput>(
  {
    tasks: s.array(s.lazy(() => exportTaskSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
