import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterPendingModifiedValuesSchema,
  type ClusterPendingModifiedValues,
} from "./cluster-pending-modified-values.js";
import { dbClusterMemberSchema, type DbClusterMember } from "./db-cluster-member.js";
import {
  dbClusterOptionGroupStatusSchema,
  type DbClusterOptionGroupStatus,
} from "./db-cluster-option-group-status.js";
import { dbClusterRoleSchema, type DbClusterRole } from "./db-cluster-role.js";
import {
  serverlessV2ScalingConfigurationInfoSchema,
  type ServerlessV2ScalingConfigurationInfo,
} from "./serverless-v2-scaling-configuration-info.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type DbCluster = {
  /**
   * AllocatedStorage always returns 1, because Neptune DB cluster storage size is not fixed, but
   * instead automatically adjusts as needed.
   */
  allocatedStorage?: number;
  /**
   * Provides the list of EC2 Availability Zones that instances in the DB cluster can be created in.
   */
  availabilityZones?: string[];
  /** Specifies the number of days for which automatic DB snapshots are retained. */
  backupRetentionPeriod?: number;
  /** Not supported by Neptune. */
  characterSetName?: string;
  /**
   * Contains the name of the initial database of this DB cluster that was provided at create time,
   * if one was specified when the DB cluster was created. This same name is returned for the life
   * of the DB cluster.
   */
  databaseName?: string;
  /**
   * Contains a user-supplied DB cluster identifier. This identifier is the unique key that
   * identifies a DB cluster.
   */
  dbClusterIdentifier?: string;
  /** Specifies the name of the DB cluster parameter group for the DB cluster. */
  dbClusterParameterGroup?: string;
  /**
   * Specifies information on the subnet group associated with the DB cluster, including the name,
   * description, and subnets in the subnet group.
   */
  dbSubnetGroup?: string;
  /** Specifies the current state of this DB cluster. */
  status?: string;
  /** Specifies the progress of the operation as a percentage. */
  percentProgress?: string;
  /** Specifies the earliest time to which a database can be restored with point-in-time restore. */
  earliestRestorableTime?: Date;
  /** Specifies the connection endpoint for the primary instance of the DB cluster. */
  endpoint?: string;
  /**
   * The reader endpoint for the DB cluster. The reader endpoint for a DB cluster load-balances
   * connections across the Read Replicas that are available in a DB cluster. As clients request new
   * connections to the reader endpoint, Neptune distributes the connection requests among the Read
   * Replicas in the DB cluster. This functionality can help balance your read workload across
   * multiple Read Replicas in your DB cluster. If a failover occurs, and the Read Replica that you
   * are connected to is promoted to be the primary instance, your connection is dropped. To
   * continue sending your read workload to other
   */
  readerEndpoint?: string;
  /** Specifies whether the DB cluster has instances in multiple Availability Zones. */
  multiAz?: boolean;
  /** Provides the name of the database engine to be used for this DB cluster. */
  engine?: string;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /** Specifies the latest time to which a database can be restored with point-in-time restore. */
  latestRestorableTime?: Date;
  /** Specifies the port that the database engine is listening on. */
  port?: number;
  /** Not supported by Neptune. */
  masterUsername?: string;
  /** Not supported by Neptune. */
  dbClusterOptionGroupMemberships?: DbClusterOptionGroupStatus[];
  /**
   * Specifies the daily time range during which automated backups are created if automated backups
   * are enabled, as determined by the BackupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /**
   * Specifies the weekly time range during which system maintenance can occur, in Universal
   * Coordinated Time (UTC).
   */
  preferredMaintenanceWindow?: string;
  /** Not supported by Neptune. */
  replicationSourceIdentifier?: string;
  /** Contains one or more identifiers of the Read Replicas associated with this DB cluster. */
  readReplicaIdentifiers?: string[];
  /** Provides the list of instances that make up the DB cluster. */
  dbClusterMembers?: DbClusterMember[];
  /** Provides a list of VPC security groups that the DB cluster belongs to. */
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  /** Specifies the ID that Amazon Route 53 assigns when you create a hosted zone. */
  hostedZoneId?: string;
  /** Specifies whether the DB cluster is encrypted. */
  storageEncrypted?: boolean;
  /** If StorageEncrypted is true, the Amazon KMS key identifier for the encrypted DB cluster. */
  kmsKeyId?: string;
  /**
   * The Amazon Region-unique, immutable identifier for the DB cluster. This identifier is found in
   * Amazon CloudTrail log entries whenever the Amazon KMS key for the DB cluster is accessed.
   */
  dbClusterResourceId?: string;
  /** The Amazon Resource Name (ARN) for the DB cluster. */
  dbClusterArn?: string;
  /**
   * Provides a list of the Amazon Identity and Access Management (IAM) roles that are associated
   * with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the
   * DB cluster to access other Amazon services on your behalf.
   */
  associatedRoles?: DbClusterRole[];
  /**
   * True if mapping of Amazon Identity and Access Management (IAM) accounts to database accounts is
   * enabled, and otherwise false.
   */
  iamDatabaseAuthenticationEnabled?: boolean;
  /** Identifies the clone group to which the DB cluster is associated. */
  cloneGroupId?: string;
  /** Specifies the time when the DB cluster was created, in Universal Coordinated Time (UTC). */
  clusterCreateTime?: Date;
  /** If set to true, tags are copied to any snapshot of the DB cluster that is created. */
  copyTagsToSnapshot?: boolean;
  /**
   * A list of the log types that this DB cluster is configured to export to CloudWatch Logs. Valid
   * log types are: audit (to publish audit logs to CloudWatch) and slowquery (to publish slow-query
   * logs to CloudWatch). See Publishing Neptune logs to Amazon CloudWatch logs.
   */
  enabledCloudwatchLogsExports?: string[];
  pendingModifiedValues?: ClusterPendingModifiedValues;
  /**
   * Indicates whether or not the DB cluster has deletion protection enabled. The database can't be
   * deleted when deletion protection is enabled.
   */
  deletionProtection?: boolean;
  /** If set to true, the DB cluster can be cloned across accounts. */
  crossAccountClone?: boolean;
  /** Time at which the DB cluster will be automatically restarted. */
  automaticRestartTime?: Date;
  serverlessV2ScalingConfiguration?: ServerlessV2ScalingConfigurationInfo;
  /**
   * Contains a user-supplied global database cluster identifier. This identifier is the unique key
   * that identifies a global database.
   */
  globalClusterIdentifier?: string;
  /** The next time you can modify the DB cluster to use the iopt1 storage type. */
  ioOptimizedNextAllowedModificationTime?: Date;
  /**
   * The storage type used by the DB cluster. Valid Values: standard – ( the default ) Provides
   * cost-effective database storage for applications with moderate to small I/O usage. iopt1 –
   * Enables I/O-Optimized storage that's designed to meet the needs of I/O-intensive graph
   * workloads that require predictable pricing with low I/O latency and consistent I/O throughput.
   * Neptune I/O-Optimized storage is only available starting with engine release 1.3.0.0.
   */
  storageType?: string;
  /**
   * The network type of the DB cluster. Valid Values: IPV4 – The DB cluster uses only IPv4
   * addresses for communication. DUAL – The DB cluster uses both IPv4 and IPv6 addresses for
   * communication.
   */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSchema: Schema<DbCluster> = s.object<DbCluster>(
  {
    allocatedStorage: s.optional(s.int()),
    availabilityZones: s.optional(s.array(s.string())),
    backupRetentionPeriod: s.optional(s.int()),
    characterSetName: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    dbClusterParameterGroup: s.optional(s.string()),
    dbSubnetGroup: s.optional(s.string()),
    status: s.optional(s.string()),
    percentProgress: s.optional(s.string()),
    earliestRestorableTime: s.optional(s.dateTime()),
    endpoint: s.optional(s.string()),
    readerEndpoint: s.optional(s.string()),
    multiAz: s.optional(s.boolean()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    latestRestorableTime: s.optional(s.dateTime()),
    port: s.optional(s.int()),
    masterUsername: s.optional(s.string()),
    dbClusterOptionGroupMemberships: s.optional(s.array(s.lazy(() => dbClusterOptionGroupStatusSchema))),
    preferredBackupWindow: s.optional(s.string()),
    preferredMaintenanceWindow: s.optional(s.string()),
    replicationSourceIdentifier: s.optional(s.string()),
    readReplicaIdentifiers: s.optional(s.array(s.string())),
    dbClusterMembers: s.optional(s.array(s.lazy(() => dbClusterMemberSchema))),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    hostedZoneId: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbClusterResourceId: s.optional(s.string()),
    dbClusterArn: s.optional(s.string()),
    associatedRoles: s.optional(s.array(s.lazy(() => dbClusterRoleSchema))),
    iamDatabaseAuthenticationEnabled: s.optional(s.boolean()),
    cloneGroupId: s.optional(s.string()),
    clusterCreateTime: s.optional(s.dateTime()),
    copyTagsToSnapshot: s.optional(s.boolean()),
    enabledCloudwatchLogsExports: s.optional(s.array(s.string())),
    pendingModifiedValues: s.optional(s.lazy(() => clusterPendingModifiedValuesSchema)),
    deletionProtection: s.optional(s.boolean()),
    crossAccountClone: s.optional(s.boolean()),
    automaticRestartTime: s.optional(s.dateTime()),
    serverlessV2ScalingConfiguration: s.optional(s.lazy(() => serverlessV2ScalingConfigurationInfoSchema)),
    globalClusterIdentifier: s.optional(s.string()),
    ioOptimizedNextAllowedModificationTime: s.optional(s.dateTime()),
    storageType: s.optional(s.string()),
    networkType: s.optional(s.string()),
    _keysMap: {
      allocatedStorage: "AllocatedStorage",
      availabilityZones: "AvailabilityZones",
      backupRetentionPeriod: "BackupRetentionPeriod",
      characterSetName: "CharacterSetName",
      databaseName: "DatabaseName",
      dbClusterIdentifier: "DBClusterIdentifier",
      dbClusterParameterGroup: "DBClusterParameterGroup",
      dbSubnetGroup: "DBSubnetGroup",
      status: "Status",
      percentProgress: "PercentProgress",
      earliestRestorableTime: "EarliestRestorableTime",
      endpoint: "Endpoint",
      readerEndpoint: "ReaderEndpoint",
      multiAz: "MultiAZ",
      engine: "Engine",
      engineVersion: "EngineVersion",
      latestRestorableTime: "LatestRestorableTime",
      port: "Port",
      masterUsername: "MasterUsername",
      dbClusterOptionGroupMemberships: "DBClusterOptionGroupMemberships",
      preferredBackupWindow: "PreferredBackupWindow",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      replicationSourceIdentifier: "ReplicationSourceIdentifier",
      readReplicaIdentifiers: "ReadReplicaIdentifiers",
      dbClusterMembers: "DBClusterMembers",
      vpcSecurityGroups: "VpcSecurityGroups",
      hostedZoneId: "HostedZoneId",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbClusterResourceId: "DbClusterResourceId",
      dbClusterArn: "DBClusterArn",
      associatedRoles: "AssociatedRoles",
      iamDatabaseAuthenticationEnabled: "IAMDatabaseAuthenticationEnabled",
      cloneGroupId: "CloneGroupId",
      clusterCreateTime: "ClusterCreateTime",
      copyTagsToSnapshot: "CopyTagsToSnapshot",
      enabledCloudwatchLogsExports: "EnabledCloudwatchLogsExports",
      pendingModifiedValues: "PendingModifiedValues",
      deletionProtection: "DeletionProtection",
      crossAccountClone: "CrossAccountClone",
      automaticRestartTime: "AutomaticRestartTime",
      serverlessV2ScalingConfiguration: "ServerlessV2ScalingConfiguration",
      globalClusterIdentifier: "GlobalClusterIdentifier",
      ioOptimizedNextAllowedModificationTime: "IOOptimizedNextAllowedModificationTime",
      storageType: "StorageType",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
