import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterEndpointNotFoundFaultError = {
  /** A message describing the details of the problem. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterEndpointNotFoundFaultErrorSchema: Schema<DbClusterEndpointNotFoundFaultError> =
  s.object<DbClusterEndpointNotFoundFaultError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
