import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingCloudwatchLogsExportsSchema,
  type PendingCloudwatchLogsExports,
} from "./pending-cloudwatch-logs-exports.js";

export type ClusterPendingModifiedValues = {
  pendingCloudwatchLogsExports?: PendingCloudwatchLogsExports;
  /** The DBClusterIdentifier value for the DB cluster. */
  dbClusterIdentifier?: string;
  /**
   * A value that indicates whether mapping of Amazon Web Services Identity and Access Management
   * (IAM) accounts to database accounts is enabled.
   */
  iamDatabaseAuthenticationEnabled?: boolean;
  /** The database engine version. */
  engineVersion?: string;
  /** The number of days for which automatic DB snapshots are retained. */
  backupRetentionPeriod?: number;
  /**
   * The pending change in storage type for the DB cluster. Valid Values: standard – ( the default )
   * Configures cost-effective database storage for applications with moderate to small I/O usage.
   * iopt1 – Enables I/O-Optimized storage that's designed to meet the needs of I/O-intensive graph
   * workloads that require predictable pricing with low I/O latency and consistent I/O throughput.
   * Neptune I/O-Optimized storage is only available starting with engine release 1.3.0.0.
   */
  storageType?: string;
  /**
   * The allocated storage size in gibibytes (GiB) for database engines. For Neptune,
   * AllocatedStorage always returns 1, because Neptune DB cluster storage size isn't fixed, but
   * instead automatically adjusts as needed.
   */
  allocatedStorage?: number;
  /**
   * The Provisioned IOPS (I/O operations per second) value. This setting is only for Multi-AZ DB
   * clusters.
   */
  iops?: number;
  /** The pending change in network type for the DB cluster. Valid Values: IPV4, DUAL */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterPendingModifiedValuesSchema: Schema<ClusterPendingModifiedValues> =
  s.object<ClusterPendingModifiedValues>(
    {
      pendingCloudwatchLogsExports: s.optional(s.lazy(() => pendingCloudwatchLogsExportsSchema)),
      dbClusterIdentifier: s.optional(s.string()),
      iamDatabaseAuthenticationEnabled: s.optional(s.boolean()),
      engineVersion: s.optional(s.string()),
      backupRetentionPeriod: s.optional(s.int()),
      storageType: s.optional(s.string()),
      allocatedStorage: s.optional(s.int()),
      iops: s.optional(s.int()),
      networkType: s.optional(s.string()),
      _keysMap: {
        pendingCloudwatchLogsExports: "PendingCloudwatchLogsExports",
        dbClusterIdentifier: "DBClusterIdentifier",
        iamDatabaseAuthenticationEnabled: "IAMDatabaseAuthenticationEnabled",
        engineVersion: "EngineVersion",
        backupRetentionPeriod: "BackupRetentionPeriod",
        storageType: "StorageType",
        allocatedStorage: "AllocatedStorage",
        iops: "Iops",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
