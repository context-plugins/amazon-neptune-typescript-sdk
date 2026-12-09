import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdfGraphSummaryValueMapSchema,
  type RdfGraphSummaryValueMap,
} from "./rdf-graph-summary-value-map.js";

export type GetRdfGraphSummaryOutput = {
  /** The HTTP return code of the request. If the request succeeded, the code is 200. */
  statusCode?: number;
  payload?: RdfGraphSummaryValueMap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRdfGraphSummaryOutputSchema: Schema<GetRdfGraphSummaryOutput> =
  s.object<GetRdfGraphSummaryOutput>(
    {
      statusCode: s.optional(s.int()),
      payload: s.optional(s.lazy(() => rdfGraphSummaryValueMapSchema)),
    },
    { additionalProperties: s.json() },
  );
