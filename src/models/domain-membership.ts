import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainMembership = {
  /** The identifier of the Active Directory Domain. */
  domain?: string;
  /**
   * The status of the DB instance's Active Directory Domain membership, such as joined,
   * pending-join, failed etc).
   */
  status?: string;
  /** The fully qualified domain name of the Active Directory Domain. */
  fqdn?: string;
  /** The name of the IAM role to be used when making API calls to the Directory Service. */
  iamRoleName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainMembershipSchema: Schema<DomainMembership> = s.object<DomainMembership>(
  {
    domain: s.optional(s.string()),
    status: s.optional(s.string()),
    fqdn: s.optional(s.string()),
    iamRoleName: s.optional(s.string()),
    _keysMap: {
      domain: "Domain",
      status: "Status",
      fqdn: "FQDN",
      iamRoleName: "IAMRoleName",
    },
  },
  { additionalProperties: s.json() },
);
