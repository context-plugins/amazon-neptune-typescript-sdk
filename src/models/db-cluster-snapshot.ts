import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshot = {
  /**
   * Provides the list of EC2 Availability Zones that instances in the DB cluster snapshot can be
   * restored in.
   */
  availabilityZones?: string[];
  /**
   * Specifies the identifier for a DB cluster snapshot. Must match the identifier of an existing
   * snapshot. After you restore a DB cluster using a DBClusterSnapshotIdentifier, you must specify
   * the same DBClusterSnapshotIdentifier for any future updates to the DB cluster. When you specify
   * this property for an update, the DB cluster is not restored from the snapshot again, and the
   * data in the database is not changed. However, if you don't specify the
   * DBClusterSnapshotIdentifier, an empty DB cluster is created, and the original DB cluster is
   * deleted. If you specify a property that is different from th
   */
  dbClusterSnapshotIdentifier?: string;
  /**
   * Specifies the DB cluster identifier of the DB cluster that this DB cluster snapshot was created
   * from.
   */
  dbClusterIdentifier?: string;
  /** Provides the time when the snapshot was taken, in Universal Coordinated Time (UTC). */
  snapshotCreateTime?: Date;
  /** Specifies the name of the database engine. */
  engine?: string;
  /** Specifies the allocated storage size in gibibytes (GiB). */
  allocatedStorage?: number;
  /** Specifies the status of this DB cluster snapshot. */
  status?: string;
  /** Specifies the port that the DB cluster was listening on at the time of the snapshot. */
  port?: number;
  /** Provides the VPC ID associated with the DB cluster snapshot. */
  vpcId?: string;
  /** Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC). */
  clusterCreateTime?: Date;
  /** Not supported by Neptune. */
  masterUsername?: string;
  /** Provides the version of the database engine for this DB cluster snapshot. */
  engineVersion?: string;
  /** Provides the license model information for this DB cluster snapshot. */
  licenseModel?: string;
  /** Provides the type of the DB cluster snapshot. */
  snapshotType?: string;
  /** Specifies the percentage of the estimated data that has been transferred. */
  percentProgress?: number;
  /** Specifies whether the DB cluster snapshot is encrypted. */
  storageEncrypted?: boolean;
  /**
   * If StorageEncrypted is true, the Amazon KMS key identifier for the encrypted DB cluster
   * snapshot.
   */
  kmsKeyId?: string;
  /** The Amazon Resource Name (ARN) for the DB cluster snapshot. */
  dbClusterSnapshotArn?: string;
  /**
   * If the DB cluster snapshot was copied from a source DB cluster snapshot, the Amazon Resource
   * Name (ARN) for the source DB cluster snapshot, otherwise, a null value.
   */
  sourceDbClusterSnapshotArn?: string;
  /**
   * True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is
   * enabled, and otherwise false.
   */
  iamDatabaseAuthenticationEnabled?: boolean;
  /** The storage type associated with the DB cluster snapshot. */
  storageType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotSchema: Schema<DbClusterSnapshot> = s.object<DbClusterSnapshot>(
  {
    availabilityZones: s.optional(s.array(s.string())),
    dbClusterSnapshotIdentifier: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    snapshotCreateTime: s.optional(s.dateTime()),
    engine: s.optional(s.string()),
    allocatedStorage: s.optional(s.int()),
    status: s.optional(s.string()),
    port: s.optional(s.int()),
    vpcId: s.optional(s.string()),
    clusterCreateTime: s.optional(s.dateTime()),
    masterUsername: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    licenseModel: s.optional(s.string()),
    snapshotType: s.optional(s.string()),
    percentProgress: s.optional(s.int()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbClusterSnapshotArn: s.optional(s.string()),
    sourceDbClusterSnapshotArn: s.optional(s.string()),
    iamDatabaseAuthenticationEnabled: s.optional(s.boolean()),
    storageType: s.optional(s.string()),
    _keysMap: {
      availabilityZones: "AvailabilityZones",
      dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      dbClusterIdentifier: "DBClusterIdentifier",
      snapshotCreateTime: "SnapshotCreateTime",
      engine: "Engine",
      allocatedStorage: "AllocatedStorage",
      status: "Status",
      port: "Port",
      vpcId: "VpcId",
      clusterCreateTime: "ClusterCreateTime",
      masterUsername: "MasterUsername",
      engineVersion: "EngineVersion",
      licenseModel: "LicenseModel",
      snapshotType: "SnapshotType",
      percentProgress: "PercentProgress",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbClusterSnapshotArn: "DBClusterSnapshotArn",
      sourceDbClusterSnapshotArn: "SourceDBClusterSnapshotArn",
      iamDatabaseAuthenticationEnabled: "IAMDatabaseAuthenticationEnabled",
      storageType: "StorageType",
    },
  },
  { additionalProperties: s.json() },
);
