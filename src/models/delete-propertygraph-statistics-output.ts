import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteStatisticsValueMapSchema,
  type DeleteStatisticsValueMap,
} from "./delete-statistics-value-map.js";

export type DeletePropertygraphStatisticsOutput = {
  /**
   * The HTTP response code: 200 if the delete was successful, or 204 if there were no statistics to
   * delete.
   */
  statusCode?: number;
  /** The cancel status. */
  status?: string;
  payload?: DeleteStatisticsValueMap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePropertygraphStatisticsOutputSchema: Schema<DeletePropertygraphStatisticsOutput> =
  s.object<DeletePropertygraphStatisticsOutput>(
    {
      statusCode: s.optional(s.int()),
      status: s.optional(s.string()),
      payload: s.optional(s.lazy(() => deleteStatisticsValueMapSchema)),
    },
    { additionalProperties: s.json() },
  );
