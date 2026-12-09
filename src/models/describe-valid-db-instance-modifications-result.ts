import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  validDbInstanceModificationsMessageSchema,
  type ValidDbInstanceModificationsMessage,
} from "./valid-db-instance-modifications-message.js";

export type DescribeValidDbInstanceModificationsResult = {
  validDbInstanceModificationsMessage?: ValidDbInstanceModificationsMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeValidDbInstanceModificationsResultSchema: Schema<DescribeValidDbInstanceModificationsResult> =
  s.object<DescribeValidDbInstanceModificationsResult>(
    {
      validDbInstanceModificationsMessage: s.optional(
        s.lazy(() => validDbInstanceModificationsMessageSchema),
      ),
      _keysMap: {
        validDbInstanceModificationsMessage: "ValidDBInstanceModificationsMessage",
      },
    },
    { additionalProperties: s.json() },
  );
