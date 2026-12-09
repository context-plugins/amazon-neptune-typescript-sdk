import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDbClusterEndpointOutput = {
  /**
   * The identifier associated with the endpoint. This parameter is stored as a lowercase string.
   */
  dbClusterEndpointIdentifier?: string;
  /**
   * The DB cluster identifier of the DB cluster associated with the endpoint. This parameter is
   * stored as a lowercase string.
   */
  dbClusterIdentifier?: string;
  /**
   * A unique system-generated identifier for an endpoint. It remains the same for the whole life of
   * the endpoint.
   */
  dbClusterEndpointResourceIdentifier?: string;
  /** The DNS address of the endpoint. */
  endpoint?: string;
  /**
   * The current status of the endpoint. One of: creating, available, deleting, inactive, modifying.
   * The inactive state applies to an endpoint that cannot be used for a certain kind of cluster,
   * such as a writer endpoint for a read-only secondary cluster in a global database.
   */
  status?: string;
  /** The type of the endpoint. One of: READER, WRITER, CUSTOM. */
  endpointType?: string;
  /** The type associated with a custom endpoint. One of: READER, WRITER, ANY. */
  customEndpointType?: string;
  /** List of DB instance identifiers that are part of the custom endpoint group. */
  staticMembers?: string[];
  /**
   * List of DB instance identifiers that aren't part of the custom endpoint group. All other
   * eligible instances are reachable through the custom endpoint. Only relevant if the list of
   * static members is empty.
   */
  excludedMembers?: string[];
  /** The Amazon Resource Name (ARN) for the endpoint. */
  dbClusterEndpointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterEndpointOutputSchema: Schema<CreateDbClusterEndpointOutput> =
  s.object<CreateDbClusterEndpointOutput>(
    {
      dbClusterEndpointIdentifier: s.optional(s.string()),
      dbClusterIdentifier: s.optional(s.string()),
      dbClusterEndpointResourceIdentifier: s.optional(s.string()),
      endpoint: s.optional(s.string()),
      status: s.optional(s.string()),
      endpointType: s.optional(s.string()),
      customEndpointType: s.optional(s.string()),
      staticMembers: s.optional(s.array(s.string())),
      excludedMembers: s.optional(s.array(s.string())),
      dbClusterEndpointArn: s.optional(s.string()),
      _keysMap: {
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterEndpointResourceIdentifier: "DBClusterEndpointResourceIdentifier",
        endpoint: "Endpoint",
        status: "Status",
        endpointType: "EndpointType",
        customEndpointType: "CustomEndpointType",
        staticMembers: "StaticMembers",
        excludedMembers: "ExcludedMembers",
        dbClusterEndpointArn: "DBClusterEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
