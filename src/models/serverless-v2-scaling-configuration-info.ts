import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerlessV2ScalingConfigurationInfo = {
  /**
   * The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless
   * cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.
   */
  minCapacity?: number;
  /**
   * The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless
   * cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.
   */
  maxCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessV2ScalingConfigurationInfoSchema: Schema<ServerlessV2ScalingConfigurationInfo> =
  s.object<ServerlessV2ScalingConfigurationInfo>(
    {
      minCapacity: s.optional(s.float64()),
      maxCapacity: s.optional(s.float64()),
      _keysMap: {
        minCapacity: "MinCapacity",
        maxCapacity: "MaxCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
