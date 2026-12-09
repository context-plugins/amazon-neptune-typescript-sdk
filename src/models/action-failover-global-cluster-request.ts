import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionFailoverGlobalClusterRequest = {
  /** @default "FailoverGlobalCluster" */
  action?: "FailoverGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * Identifier of the Neptune global database that should be failed over. The identifier is the
   * unique key assigned by the user when the Neptune global database was created. In other words,
   * it's the name of the global database that you want to fail over. Constraints: Must match the
   * identifier of an existing Neptune global database.
   */
  globalClusterIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to
   * primary for the global database.
   */
  targetDbClusterIdentifier: string;
  /**
   * Specifies whether to allow data loss for this global database cluster operation. Allowing data
   * loss triggers a global failover operation. If you don't specify AllowDataLoss, the global
   * database cluster operation defaults to a switchover. Constraints: Can't be specified together
   * with the Switchover parameter.
   */
  allowDataLoss?: boolean;
  /**
   * Specifies whether to switch over this global database cluster. Constraints: Can't be specified
   * together with the AllowDataLoss parameter.
   */
  switchover?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionFailoverGlobalClusterRequestSchema: Schema<ActionFailoverGlobalClusterRequest> =
  s.object<ActionFailoverGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("FailoverGlobalCluster"), "FailoverGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      targetDbClusterIdentifier: s.string(),
      allowDataLoss: s.optional(s.boolean()),
      switchover: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        targetDbClusterIdentifier: "TargetDbClusterIdentifier",
        allowDataLoss: "AllowDataLoss",
        switchover: "Switchover",
      },
    },
    { additionalProperties: s.json() },
  );
