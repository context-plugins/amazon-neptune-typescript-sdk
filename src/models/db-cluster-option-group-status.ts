import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterOptionGroupStatus = {
  /** Not supported by Neptune. */
  dbClusterOptionGroupName?: string;
  /** Not supported by Neptune. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterOptionGroupStatusSchema: Schema<DbClusterOptionGroupStatus> =
  s.object<DbClusterOptionGroupStatus>(
    {
      dbClusterOptionGroupName: s.optional(s.string()),
      status: s.optional(s.string()),
      _keysMap: {
        dbClusterOptionGroupName: "DBClusterOptionGroupName",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
