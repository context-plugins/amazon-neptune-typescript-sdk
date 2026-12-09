import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeDbParameterGroupsRequest = {
  /** @default "DescribeDBParameterGroups" */
  action?: "DescribeDBParameterGroups";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of a specific DB parameter group to return details for. Constraints: If supplied, must
   * match the name of an existing DBClusterParameterGroup.
   */
  dbParameterGroupName?: string;
  /** This parameter is not currently supported. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous DescribeDBParameterGroups request. If this
   * parameter is specified, the response includes only records beyond the marker, up to the value
   * specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeDbParameterGroupsRequestSchema: Schema<ActionDescribeDbParameterGroupsRequest> =
  s.object<ActionDescribeDbParameterGroupsRequest>(
    {
      action: s.defaulted(s.literal("DescribeDBParameterGroups"), "DescribeDBParameterGroups"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbParameterGroupName: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbParameterGroupName: "DBParameterGroupName",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
