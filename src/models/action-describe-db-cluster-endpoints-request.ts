import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbClusterEndpointsRequest = {
  /** @default "DescribeDBClusterEndpoints" */
  action?: "DescribeDBClusterEndpoints";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is
   * stored as a lowercase string.
   */
  dbClusterIdentifier?: string;
  /** The identifier of the endpoint to describe. This parameter is stored as a lowercase string. */
  dbClusterEndpointIdentifier?: string;
  /**
   * A set of name-value pairs that define which endpoints to include in the output. The filters are
   * specified as name-value pairs, in the format
   * Name=endpoint_type,Values=endpoint_type1,endpoint_type2,.... Name can be one of:
   * db-cluster-endpoint-type, db-cluster-endpoint-custom-type, db-cluster-endpoint-id,
   * db-cluster-endpoint-status. Values for the db-cluster-endpoint-type filter can be one or more
   * of: reader, writer, custom. Values for the db-cluster-endpoint-custom-type filter can be one or
   * more of: reader, any. Values for the db-cluster-endpoint-status filter can be one or more of:
   * available,
   */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * you can retrieve the remaining results. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous DescribeDBClusterEndpoints request. If this
   * parameter is specified, the response includes only records beyond the marker, up to the value
   * specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbClusterEndpointsRequestSchema: Schema<ActionDescribeDbClusterEndpointsRequest> =
  s.object<ActionDescribeDbClusterEndpointsRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBClusterEndpoints"), "DescribeDBClusterEndpoints"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.optional(s.string()),
      dbClusterEndpointIdentifier: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
