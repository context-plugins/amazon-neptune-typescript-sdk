import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeEngineDefaultParametersRequest = {
  /** @default "DescribeEngineDefaultParameters" */
  action?: "DescribeEngineDefaultParameters";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The name of the DB parameter group family. */
  dbParameterGroupFamily: string;
  /** Not currently supported. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous DescribeEngineDefaultParameters request. If
   * this parameter is specified, the response includes only records beyond the marker, up to the
   * value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeEngineDefaultParametersRequestSchema: Schema<ActionDescribeEngineDefaultParametersRequest> =
  s.object<ActionDescribeEngineDefaultParametersRequest>(
    {
      action: s.defaulted(s.literal("DescribeEngineDefaultParameters"), "DescribeEngineDefaultParameters"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbParameterGroupFamily: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
