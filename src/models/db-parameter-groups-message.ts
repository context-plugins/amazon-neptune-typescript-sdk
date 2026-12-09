import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbParameterGroupSchema, type DbParameterGroup } from "./db-parameter-group.js";

export type DbParameterGroupsMessage = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A list of DBParameterGroup instances. */
  dbParameterGroups?: DbParameterGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbParameterGroupsMessageSchema: Schema<DbParameterGroupsMessage> =
  s.object<DbParameterGroupsMessage>(
    {
      marker: s.optional(s.string()),
      dbParameterGroups: s.optional(s.array(s.lazy(() => dbParameterGroupSchema))),
      _keysMap: {
        marker: "Marker",
        dbParameterGroups: "DBParameterGroups",
      },
    },
    { additionalProperties: s.json() },
  );
