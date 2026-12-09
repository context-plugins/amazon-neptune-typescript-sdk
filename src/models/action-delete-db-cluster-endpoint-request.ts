import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteDbClusterEndpointRequest = {
  /** @default "DeleteDBClusterEndpoint" */
  action?: "DeleteDBClusterEndpoint";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier associated with the custom endpoint. This parameter is stored as a lowercase
   * string.
   */
  dbClusterEndpointIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteDbClusterEndpointRequestSchema: Schema<ActionDeleteDbClusterEndpointRequest> =
  s.object<ActionDeleteDbClusterEndpointRequest>(
    {
      action: s.defaulted(s.literal("DeleteDBClusterEndpoint"), "DeleteDBClusterEndpoint"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterEndpointIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
