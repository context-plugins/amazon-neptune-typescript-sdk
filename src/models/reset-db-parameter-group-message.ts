import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ResetDbParameterGroupMessage = {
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

export const resetDbParameterGroupMessageSchema: Schema<ResetDbParameterGroupMessage> =
  s.object<ResetDbParameterGroupMessage>(
    {
      dbParameterGroupName: s.string(),
      resetAllParameters: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        dbParameterGroupName: "DBParameterGroupName",
        resetAllParameters: "ResetAllParameters",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
