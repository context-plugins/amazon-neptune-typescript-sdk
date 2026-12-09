import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSwitchoverGlobalClusterRequest = {
  /** @default "SwitchoverGlobalCluster" */
  action?: "SwitchoverGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the global database cluster to switch over. This parameter isn't
   * case-sensitive. Constraints: Must match the identifier of an existing global database cluster.
   */
  globalClusterIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) of the secondary Neptune DB cluster that you want to promote to
   * primary for the global database.
   */
  targetDbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSwitchoverGlobalClusterRequestSchema: Schema<ActionSwitchoverGlobalClusterRequest> =
  s.object<ActionSwitchoverGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("SwitchoverGlobalCluster"), "SwitchoverGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      targetDbClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        targetDbClusterIdentifier: "TargetDbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
