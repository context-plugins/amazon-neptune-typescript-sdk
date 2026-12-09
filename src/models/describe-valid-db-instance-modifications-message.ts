import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeValidDbInstanceModificationsMessage = {
  /** The customer identifier or the ARN of your DB instance. */
  dbInstanceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeValidDbInstanceModificationsMessageSchema: Schema<DescribeValidDbInstanceModificationsMessage> =
  s.object<DescribeValidDbInstanceModificationsMessage>(
    {
      dbInstanceIdentifier: s.string(),
      _keysMap: {
        dbInstanceIdentifier: "DBInstanceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
