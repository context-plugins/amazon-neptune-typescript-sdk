import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbSecurityGroupMembership = {
  /** The name of the DB security group. */
  dbSecurityGroupName?: string;
  /** The status of the DB security group. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbSecurityGroupMembershipSchema: Schema<DbSecurityGroupMembership> =
  s.object<DbSecurityGroupMembership>(
    {
      dbSecurityGroupName: s.optional(s.string()),
      status: s.optional(s.string()),
      _keysMap: {
        dbSecurityGroupName: "DBSecurityGroupName",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
