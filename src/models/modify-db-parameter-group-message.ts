import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type ModifyDbParameterGroupMessage = {
  /**
   * The name of the DB parameter group. Constraints: If supplied, must match the name of an
   * existing DBParameterGroup.
   */
  dbParameterGroupName: string;
  /**
   * An array of parameter names, values, and the apply method for the parameter update. At least
   * one parameter name, value, and apply method must be supplied; subsequent arguments are
   * optional. A maximum of 20 parameters can be modified in a single request. Valid Values (for the
   * application method): immediate | pending-reboot You can use the immediate value with dynamic
   * parameters only. You can use the pending-reboot value for both dynamic and static parameters,
   * and changes are applied when you reboot the DB instance without failover.
   */
  parameters: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbParameterGroupMessageSchema: Schema<ModifyDbParameterGroupMessage> =
  s.object<ModifyDbParameterGroupMessage>(
    {
      dbParameterGroupName: s.string(),
      parameters: s.array(s.lazy(() => parameterSchema)),
      _keysMap: {
        dbParameterGroupName: "DBParameterGroupName",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
