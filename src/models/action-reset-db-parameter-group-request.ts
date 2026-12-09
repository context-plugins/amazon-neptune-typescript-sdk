import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ActionResetDbParameterGroupRequest = {
  /** @default "ResetDBParameterGroup" */
  action?: "ResetDBParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the DB parameter group. Constraints: Must match the name of an existing
   * DBParameterGroup.
   */
  dbParameterGroupName: string;
  /**
   * Specifies whether (true) or not (false) to reset all parameters in the DB parameter group to
   * default values. Default: true
   */
  resetAllParameters?: boolean;
  /**
   * To reset the entire DB parameter group, specify the DBParameterGroup name and
   * ResetAllParameters parameters. To reset specific parameters, provide a list of the following:
   * ParameterName and ApplyMethod. A maximum of 20 parameters can be modified in a single request.
   * Valid Values (for Apply method): pending-reboot
   */
  parameters?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetDbParameterGroupRequestSchema: Schema<ActionResetDbParameterGroupRequest> =
  s.object<ActionResetDbParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("ResetDBParameterGroup"), "ResetDBParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbParameterGroupName: s.string(),
      resetAllParameters: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbParameterGroupName: "DBParameterGroupName",
        resetAllParameters: "ResetAllParameters",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
