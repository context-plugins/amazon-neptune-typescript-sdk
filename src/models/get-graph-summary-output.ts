import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { graphDataSummarySchema, type GraphDataSummary } from "./graph-data-summary.js";

export type GetGraphSummaryOutput = {
  /** Display the version of this tool. */
  version?: string;
  /**
   * The timestamp, in ISO 8601 format, of the time at which Neptune Analytics last computed
   * statistics.
   */
  lastStatisticsComputationTime?: string;
  graphSummary?: GraphDataSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGraphSummaryOutputSchema: Schema<GetGraphSummaryOutput> = s.object<GetGraphSummaryOutput>(
  {
    version: s.optional(s.string()),
    lastStatisticsComputationTime: s.optional(s.string()),
    graphSummary: s.optional(s.lazy(() => graphDataSummarySchema)),
  },
  { additionalProperties: s.json() },
);
