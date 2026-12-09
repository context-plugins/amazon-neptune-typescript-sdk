import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPromoteReadReplicaDbClusterRequest = {
  /** @default "PromoteReadReplicaDBCluster" */
  action?: "PromoteReadReplicaDBCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** Not supported. */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPromoteReadReplicaDbClusterRequestSchema: Schema<ActionPromoteReadReplicaDbClusterRequest> =
  s.object<ActionPromoteReadReplicaDbClusterRequest>(
    {
      action: s.defaulted(s.literal("PromoteReadReplicaDBCluster"), "PromoteReadReplicaDBCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
