import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbClusterEndpointMessage = {
  /**
   * The identifier associated with the custom endpoint. This parameter is stored as a lowercase
   * string.
   */
  dbClusterEndpointIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterEndpointMessageSchema: Schema<DeleteDbClusterEndpointMessage> =
  s.object<DeleteDbClusterEndpointMessage>(
    {
      dbClusterEndpointIdentifier: s.string(),
      _keysMap: {
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
