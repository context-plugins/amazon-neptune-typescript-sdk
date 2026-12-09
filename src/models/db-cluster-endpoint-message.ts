import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterEndpointSchema, type DbClusterEndpoint } from "./db-cluster-endpoint.js";

export type DbClusterEndpointMessage = {
  /**
   * An optional pagination token provided by a previous DescribeDBClusterEndpoints request. If this
   * parameter is specified, the response includes only records beyond the marker, up to the value
   * specified by MaxRecords.
   */
  marker?: string;
  /**
   * Contains the details of the endpoints associated with the cluster and matching any filter
   * conditions.
   */
  dbClusterEndpoints?: DbClusterEndpoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterEndpointMessageSchema: Schema<DbClusterEndpointMessage> =
  s.object<DbClusterEndpointMessage>(
    {
      marker: s.optional(s.string()),
      dbClusterEndpoints: s.optional(s.array(s.lazy(() => dbClusterEndpointSchema))),
      _keysMap: {
        marker: "Marker",
        dbClusterEndpoints: "DBClusterEndpoints",
      },
    },
    { additionalProperties: s.json() },
  );
