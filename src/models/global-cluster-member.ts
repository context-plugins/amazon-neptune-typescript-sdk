import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalClusterMember = {
  /** The Amazon Resource Name (ARN) for each Neptune cluster. */
  dbClusterArn?: string;
  /**
   * The Amazon Resource Name (ARN) for each read-only secondary cluster associated with the Neptune
   * global database.
   */
  readers?: string[];
  /**
   * Specifies whether the Neptune cluster is the primary cluster (that is, has read-write
   * capability) for the Neptune global database with which it is associated.
   */
  isWriter?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterMemberSchema: Schema<GlobalClusterMember> = s.object<GlobalClusterMember>(
  {
    dbClusterArn: s.optional(s.string()),
    readers: s.optional(s.array(s.string())),
    isWriter: s.optional(s.boolean()),
    _keysMap: {
      dbClusterArn: "DBClusterArn",
      readers: "Readers",
      isWriter: "IsWriter",
    },
  },
  { additionalProperties: s.json() },
);
