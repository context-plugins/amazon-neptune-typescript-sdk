import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbParameterGroupRequest = {
  /** @default "DeleteDBParameterGroup" */
  action?: "DeleteDBParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the DB parameter group. Constraints: Must be the name of an existing DB parameter
   * group You can't delete a default DB parameter group Cannot be associated with any DB instances
   */
  dbParameterGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbParameterGroupRequestSchema: Schema<ActionDeleteDbParameterGroupRequest> =
  s.object<ActionDeleteDbParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBParameterGroup"), "DeleteDBParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbParameterGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbParameterGroupName: "DBParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
