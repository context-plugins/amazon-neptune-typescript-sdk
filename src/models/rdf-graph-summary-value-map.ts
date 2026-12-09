import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rdfGraphSummarySchema, type RdfGraphSummary } from "./rdf-graph-summary.js";

export type RdfGraphSummaryValueMap = {
  /** The version of this graph summary response. */
  version?: string;
  /** The timestamp, in ISO 8601 format, of the time at which Neptune last computed statistics. */
  lastStatisticsComputationTime?: string;
  graphSummary?: RdfGraphSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdfGraphSummaryValueMapSchema: Schema<RdfGraphSummaryValueMap> =
  s.object<RdfGraphSummaryValueMap>(
    {
      version: s.optional(s.string()),
      lastStatisticsComputationTime: s.optional(s.string()),
      graphSummary: s.optional(s.lazy(() => rdfGraphSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
