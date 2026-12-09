import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbClusterEndpointRequest = {
  /** @default "CreateDBClusterEndpoint" */
  action?: "CreateDBClusterEndpoint";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is
   * stored as a lowercase string.
   */
  dbClusterIdentifier: string;
  /** The identifier to use for the new endpoint. This parameter is stored as a lowercase string. */
  dbClusterEndpointIdentifier: string;
  /** The type of the endpoint. One of: READER, WRITER, ANY. */
  endpointType: string;
  /** List of DB instance identifiers that are part of the custom endpoint group. */
  staticMembers?: string[];
  /**
   * List of DB instance identifiers that aren't part of the custom endpoint group. All other
   * eligible instances are reachable through the custom endpoint. Only relevant if the list of
   * static members is empty.
   */
  excludedMembers?: string[];
  /** The tags to be assigned to the Amazon Neptune resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDbClusterEndpointRequestSchema: Schema<ActionCreateDbClusterEndpointRequest> =
  s.object<ActionCreateDbClusterEndpointRequest>(
    {
      action: s.defaulted(s.literal("CreateDBClusterEndpoint"), "CreateDBClusterEndpoint"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterIdentifier: s.string(),
      dbClusterEndpointIdentifier: s.string(),
      endpointType: s.string(),
      staticMembers: s.optional(s.array(s.string())),
      excludedMembers: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        endpointType: "EndpointType",
        staticMembers: "StaticMembers",
        excludedMembers: "ExcludedMembers",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
