import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyDbClusterEndpointMessage = {
  /** The identifier of the endpoint to modify. This parameter is stored as a lowercase string. */
  dbClusterEndpointIdentifier: string;
  /** The type of the endpoint. One of: READER, WRITER, ANY. */
  endpointType?: string;
  /** List of DB instance identifiers that are part of the custom endpoint group. */
  staticMembers?: string[];
  /**
   * List of DB instance identifiers that aren't part of the custom endpoint group. All other
   * eligible instances are reachable through the custom endpoint. Only relevant if the list of
   * static members is empty.
   */
  excludedMembers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbClusterEndpointMessageSchema: Schema<ModifyDbClusterEndpointMessage> =
  s.object<ModifyDbClusterEndpointMessage>(
    {
      dbClusterEndpointIdentifier: s.string(),
      endpointType: s.optional(s.string()),
      staticMembers: s.optional(s.array(s.string())),
      excludedMembers: s.optional(s.array(s.string())),
      _keysMap: {
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        endpointType: "EndpointType",
        staticMembers: "StaticMembers",
        excludedMembers: "ExcludedMembers",
      },
    },
    { additionalProperties: s.json() },
  );
