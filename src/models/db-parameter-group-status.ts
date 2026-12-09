import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbParameterGroupStatus = {
  /** The name of the DB parameter group. */
  dbParameterGroupName?: string;
  /** The status of parameter updates. */
  parameterApplyStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbParameterGroupStatusSchema: Schema<DbParameterGroupStatus> = s.object<DbParameterGroupStatus>(
  {
    dbParameterGroupName: s.optional(s.string()),
    parameterApplyStatus: s.optional(s.string()),
    _keysMap: {
      dbParameterGroupName: "DBParameterGroupName",
      parameterApplyStatus: "ParameterApplyStatus",
    },
  },
  { additionalProperties: s.json() },
);
