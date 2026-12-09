import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeValidDbInstanceModificationsRequest = {
  /** @default "DescribeValidDBInstanceModifications" */
  action?: "DescribeValidDBInstanceModifications";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The customer identifier or the ARN of your DB instance. */
  dbInstanceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeValidDbInstanceModificationsRequestSchema: Schema<ActionDescribeValidDbInstanceModificationsRequest> =
  s.object<ActionDescribeValidDbInstanceModificationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeValidDBInstanceModifications"),
        "DescribeValidDBInstanceModifications",
      ),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbInstanceIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbInstanceIdentifier: "DBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
