import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverStateSchema, type FailoverState } from "./failover-state.js";
import { globalClusterMemberSchema, type GlobalClusterMember } from "./global-cluster-member.js";
import { tagSchema, type Tag } from "./tag.js";

export type GlobalCluster = {
  /**
   * Contains a user-supplied global database cluster identifier. This identifier is the unique key
   * that identifies a global database.
   */
  globalClusterIdentifier?: string;
  /**
   * An immutable identifier for the global database that is unique within all regions. This
   * identifier is found in CloudTrail log entries whenever the KMS key for the DB cluster is
   * accessed.
   */
  globalClusterResourceId?: string;
  /** The Amazon Resource Name (ARN) for the global database. */
  globalClusterArn?: string;
  /** Specifies the current state of this global database. */
  status?: string;
  /** The Neptune database engine used by the global database ("neptune"). */
  engine?: string;
  /** The Neptune engine version used by the global database. */
  engineVersion?: string;
  /** The default database name within the new global database cluster. */
  databaseName?: string;
  /** The storage encryption setting for the global database. */
  storageEncrypted?: boolean;
  /** The deletion protection setting for the global database. */
  deletionProtection?: boolean;
  /**
   * A list of cluster ARNs and instance ARNs for all the DB clusters that are part of the global
   * database.
   */
  globalClusterMembers?: GlobalClusterMember[];
  failoverState?: FailoverState;
  /** A list of global cluster tags. */
  tagList?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterSchema: Schema<GlobalCluster> = s.object<GlobalCluster>(
  {
    globalClusterIdentifier: s.optional(s.string()),
    globalClusterResourceId: s.optional(s.string()),
    globalClusterArn: s.optional(s.string()),
    status: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    deletionProtection: s.optional(s.boolean()),
    globalClusterMembers: s.optional(s.array(s.lazy(() => globalClusterMemberSchema))),
    failoverState: s.optional(s.lazy(() => failoverStateSchema)),
    tagList: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      globalClusterIdentifier: "GlobalClusterIdentifier",
      globalClusterResourceId: "GlobalClusterResourceId",
      globalClusterArn: "GlobalClusterArn",
      status: "Status",
      engine: "Engine",
      engineVersion: "EngineVersion",
      databaseName: "DatabaseName",
      storageEncrypted: "StorageEncrypted",
      deletionProtection: "DeletionProtection",
      globalClusterMembers: "GlobalClusterMembers",
      failoverState: "FailoverState",
      tagList: "TagList",
    },
  },
  { additionalProperties: s.json() },
);
