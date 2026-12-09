import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveFromGlobalClusterMessage = {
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

export const removeFromGlobalClusterMessageSchema: Schema<RemoveFromGlobalClusterMessage> =
  s.object<RemoveFromGlobalClusterMessage>(
    {
      globalClusterIdentifier: s.string(),
      dbClusterIdentifier: s.string(),
      _keysMap: {
        globalClusterIdentifier: "GlobalClusterIdentifier",
        dbClusterIdentifier: "DbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
