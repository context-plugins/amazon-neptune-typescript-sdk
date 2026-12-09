import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshotAlreadyExistsFault = {
  /** A message describing the details of the problem. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotAlreadyExistsFaultSchema: Schema<DbClusterSnapshotAlreadyExistsFault> =
  s.object<DbClusterSnapshotAlreadyExistsFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
