import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertygraphSummarySchema, type PropertygraphSummary } from "./propertygraph-summary.js";

export type PropertygraphSummaryValueMap = {
  /** The version of this graph summary response. */
  version?: string;
  /** The timestamp, in ISO 8601 format, of the time at which Neptune last computed statistics. */
  lastStatisticsComputationTime?: string;
  graphSummary?: PropertygraphSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertygraphSummaryValueMapSchema: Schema<PropertygraphSummaryValueMap> =
  s.object<PropertygraphSummaryValueMap>(
    {
      version: s.optional(s.string()),
      lastStatisticsComputationTime: s.optional(s.string()),
      graphSummary: s.optional(s.lazy(() => propertygraphSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
