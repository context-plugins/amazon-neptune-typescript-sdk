import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveFromGlobalClusterRequest = {
  /** @default "RemoveFromGlobalCluster" */
  action?: "RemoveFromGlobalCluster";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the Neptune global database from which to detach the specified Neptune DB
   * cluster.
   */
  globalClusterIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) identifying the cluster to be detached from the Neptune global
   * database cluster.
   */
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveFromGlobalClusterRequestSchema: Schema<ActionRemoveFromGlobalClusterRequest> =
  s.object<ActionRemoveFromGlobalClusterRequest>(
    {
      action: s.defaulted(s.literal("RemoveFromGlobalCluster"), "RemoveFromGlobalCluster"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      globalClusterIdentifier: s.string(),
      dbClusterIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        globalClusterIdentifier: "GlobalClusterIdentifier",
        dbClusterIdentifier: "DbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
