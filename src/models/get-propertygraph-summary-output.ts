import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propertygraphSummaryValueMapSchema,
  type PropertygraphSummaryValueMap,
} from "./propertygraph-summary-value-map.js";

export type GetPropertygraphSummaryOutput = {
  /** The HTTP return code of the request. If the request succeeded, the code is 200. */
  statusCode?: number;
  payload?: PropertygraphSummaryValueMap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPropertygraphSummaryOutputSchema: Schema<GetPropertygraphSummaryOutput> =
  s.object<GetPropertygraphSummaryOutput>(
    {
      statusCode: s.optional(s.int()),
      payload: s.optional(s.lazy(() => propertygraphSummaryValueMapSchema)),
    },
    { additionalProperties: s.json() },
  );
