import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterRole = {
  /** The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster. */
  roleArn?: string;
  /**
   * Describes the state of association between the IAM role and the DB cluster. The Status property
   * returns one of the following values: ACTIVE - the IAM role ARN is associated with the DB
   * cluster and can be used to access other Amazon services on your behalf. PENDING - the IAM role
   * ARN is being associated with the DB cluster. INVALID - the IAM role ARN is associated with the
   * DB cluster, but the DB cluster is unable to assume the IAM role in order to access other Amazon
   * services on your behalf.
   */
  status?: string;
  /**
   * The name of the feature associated with the Amazon Identity and Access Management (IAM) role.
   * For the list of supported feature names, see DescribeDBEngineVersions.
   */
  featureName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterRoleSchema: Schema<DbClusterRole> = s.object<DbClusterRole>(
  {
    roleArn: s.optional(s.string()),
    status: s.optional(s.string()),
    featureName: s.optional(s.string()),
    _keysMap: {
      roleArn: "RoleArn",
      status: "Status",
      featureName: "FeatureName",
    },
  },
  { additionalProperties: s.json() },
);
