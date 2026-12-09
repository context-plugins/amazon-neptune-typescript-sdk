import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SwitchoverGlobalClusterMessage = {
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

export const switchoverGlobalClusterMessageSchema: Schema<SwitchoverGlobalClusterMessage> =
  s.object<SwitchoverGlobalClusterMessage>(
    {
      globalClusterIdentifier: s.string(),
      targetDbClusterIdentifier: s.string(),
      _keysMap: {
        globalClusterIdentifier: "GlobalClusterIdentifier",
        targetDbClusterIdentifier: "TargetDbClusterIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
