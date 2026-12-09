import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceStatusInfoSchema, type DbInstanceStatusInfo } from "./db-instance-status-info.js";
import { dbParameterGroupStatusSchema, type DbParameterGroupStatus } from "./db-parameter-group-status.js";
import {
  dbSecurityGroupMembershipSchema,
  type DbSecurityGroupMembership,
} from "./db-security-group-membership.js";
import { dbSubnetGroupSchema, type DbSubnetGroup } from "./db-subnet-group.js";
import { domainMembershipSchema, type DomainMembership } from "./domain-membership.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";
import { optionGroupMembershipSchema, type OptionGroupMembership } from "./option-group-membership.js";
import { pendingModifiedValuesSchema, type PendingModifiedValues } from "./pending-modified-values.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type DbInstance = {
  /**
   * Contains a user-supplied database identifier. This identifier is the unique key that identifies
   * a DB instance.
   */
  dbInstanceIdentifier?: string;
  /** Contains the name of the compute and memory capacity class of the DB instance. */
  dbInstanceClass?: string;
  /** Provides the name of the database engine to be used for this DB instance. */
  engine?: string;
  /** Specifies the current state of this database. */
  dbInstanceStatus?: string;
  /** Not supported by Neptune. */
  masterUsername?: string;
  /** The database name. */
  dbName?: string;
  endpoint?: Endpoint;
  /** Not supported by Neptune. */
  allocatedStorage?: number;
  /** Provides the date and time the DB instance was created. */
  instanceCreateTime?: Date;
  /**
   * Specifies the daily time range during which automated backups are created if automated backups
   * are enabled, as determined by the BackupRetentionPeriod.
   */
  preferredBackupWindow?: string;
  /** Specifies the number of days for which automatic DB snapshots are retained. */
  backupRetentionPeriod?: number;
  /**
   * Provides List of DB security group elements containing only DBSecurityGroup.Name and
   * DBSecurityGroup.Status subelements.
   */
  dbSecurityGroups?: DbSecurityGroupMembership[];
  /** Provides a list of VPC security group elements that the DB instance belongs to. */
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  /** Provides the list of DB parameter groups applied to this DB instance. */
  dbParameterGroups?: DbParameterGroupStatus[];
  /** Specifies the name of the Availability Zone the DB instance is located in. */
  availabilityZone?: string;
  dbSubnetGroup?: DbSubnetGroup;
  /**
   * Specifies the weekly time range during which system maintenance can occur, in Universal
   * Coordinated Time (UTC).
   */
  preferredMaintenanceWindow?: string;
  pendingModifiedValues?: PendingModifiedValues;
  /** Specifies the latest time to which a database can be restored with point-in-time restore. */
  latestRestorableTime?: Date;
  /** Specifies if the DB instance is a Multi-AZ deployment. */
  multiAz?: boolean;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /** Indicates that minor version patches are applied automatically. */
  autoMinorVersionUpgrade?: boolean;
  /** Contains the identifier of the source DB instance if this DB instance is a Read Replica. */
  readReplicaSourceDbInstanceIdentifier?: string;
  /** Contains one or more identifiers of the Read Replicas associated with this DB instance. */
  readReplicaDbInstanceIdentifiers?: string[];
  /** Contains one or more identifiers of DB clusters that are Read Replicas of this DB instance. */
  readReplicaDbClusterIdentifiers?: string[];
  /** License model information for this DB instance. */
  licenseModel?: string;
  /** Specifies the Provisioned IOPS (I/O operations per second) value. */
  iops?: number;
  /** (Not supported by Neptune) */
  optionGroupMemberships?: OptionGroupMembership[];
  /** (Not supported by Neptune) */
  characterSetName?: string;
  /**
   * If present, specifies the name of the secondary Availability Zone for a DB instance with
   * multi-AZ support.
   */
  secondaryAvailabilityZone?: string;
  /**
   * Indicates whether the DB instance is publicly accessible. When the DB instance is publicly
   * accessible and you connect from outside of the DB instance's virtual private cloud (VPC), its
   * Domain Name System (DNS) endpoint resolves to the public IP address. When you connect from
   * within the same VPC as the DB instance, the endpoint resolves to the private IP address. Access
   * to the DB instance is ultimately controlled by the security group it uses. That public access
   * isn't permitted if the security group assigned to the DB cluster doesn't permit it. When the DB
   * instance isn't publicly accessible, it
   */
  publiclyAccessible?: boolean;
  /** The status of a Read Replica. If the instance is not a Read Replica, this is blank. */
  statusInfos?: DbInstanceStatusInfo[];
  /** Specifies the storage type associated with the DB instance. */
  storageType?: string;
  /** The ARN from the key store with which the instance is associated for TDE encryption. */
  tdeCredentialArn?: string;
  /**
   * Specifies the port that the DB instance listens on. If the DB instance is part of a DB cluster,
   * this can be a different port than the DB cluster port.
   */
  dbInstancePort?: number;
  /**
   * If the DB instance is a member of a DB cluster, contains the name of the DB cluster that the DB
   * instance is a member of.
   */
  dbClusterIdentifier?: string;
  /** Not supported: The encryption for DB instances is managed by the DB cluster. */
  storageEncrypted?: boolean;
  /** Not supported: The encryption for DB instances is managed by the DB cluster. */
  kmsKeyId?: string;
  /**
   * The Amazon Region-unique, immutable identifier for the DB instance. This identifier is found in
   * Amazon CloudTrail log entries whenever the Amazon KMS key for the DB instance is accessed.
   */
  dbiResourceId?: string;
  /** The identifier of the CA certificate for this DB instance. */
  caCertificateIdentifier?: string;
  /** Not supported */
  domainMemberships?: DomainMembership[];
  /** Specifies whether tags are copied from the DB instance to snapshots of the DB instance. */
  copyTagsToSnapshot?: boolean;
  /**
   * The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the
   * DB instance.
   */
  monitoringInterval?: number;
  /**
   * The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log stream that receives the
   * Enhanced Monitoring metrics data for the DB instance.
   */
  enhancedMonitoringResourceArn?: string;
  /**
   * The ARN for the IAM role that permits Neptune to send Enhanced Monitoring metrics to Amazon
   * CloudWatch Logs.
   */
  monitoringRoleArn?: string;
  /**
   * A value that specifies the order in which a Read Replica is promoted to the primary instance
   * after a failure of the existing primary instance.
   */
  promotionTier?: number;
  /** The Amazon Resource Name (ARN) for the DB instance. */
  dbInstanceArn?: string;
  /** Not supported. */
  timezone?: string;
  /**
   * True if Amazon Identity and Access Management (IAM) authentication is enabled, and otherwise
   * false.
   */
  iamDatabaseAuthenticationEnabled?: boolean;
  /** (Not supported by Neptune) */
  performanceInsightsEnabled?: boolean;
  /** (Not supported by Neptune) */
  performanceInsightsKmsKeyId?: string;
  /** A list of log types that this DB instance is configured to export to CloudWatch Logs. */
  enabledCloudwatchLogsExports?: string[];
  /**
   * Indicates whether or not the DB instance has deletion protection enabled. The instance can't be
   * deleted when deletion protection is enabled. See Deleting a DB Instance.
   */
  deletionProtection?: boolean;
  /**
   * The network type of the DB instance. Inherited from the DB cluster. Valid Values: IPV4, DUAL
   */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceSchema: Schema<DbInstance> = s.object<DbInstance>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    dbInstanceClass: s.optional(s.string()),
    engine: s.optional(s.string()),
    dbInstanceStatus: s.optional(s.string()),
    masterUsername: s.optional(s.string()),
    dbName: s.optional(s.string()),
    endpoint: s.optional(s.lazy(() => endpointSchema)),
    allocatedStorage: s.optional(s.int()),
    instanceCreateTime: s.optional(s.dateTime()),
    preferredBackupWindow: s.optional(s.string()),
    backupRetentionPeriod: s.optional(s.int()),
    dbSecurityGroups: s.optional(s.array(s.lazy(() => dbSecurityGroupMembershipSchema))),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    dbParameterGroups: s.optional(s.array(s.lazy(() => dbParameterGroupStatusSchema))),
    availabilityZone: s.optional(s.string()),
    dbSubnetGroup: s.optional(s.lazy(() => dbSubnetGroupSchema)),
    preferredMaintenanceWindow: s.optional(s.string()),
    pendingModifiedValues: s.optional(s.lazy(() => pendingModifiedValuesSchema)),
    latestRestorableTime: s.optional(s.dateTime()),
    multiAz: s.optional(s.boolean()),
    engineVersion: s.optional(s.string()),
    autoMinorVersionUpgrade: s.optional(s.boolean()),
    readReplicaSourceDbInstanceIdentifier: s.optional(s.string()),
    readReplicaDbInstanceIdentifiers: s.optional(s.array(s.string())),
    readReplicaDbClusterIdentifiers: s.optional(s.array(s.string())),
    licenseModel: s.optional(s.string()),
    iops: s.optional(s.int()),
    optionGroupMemberships: s.optional(s.array(s.lazy(() => optionGroupMembershipSchema))),
    characterSetName: s.optional(s.string()),
    secondaryAvailabilityZone: s.optional(s.string()),
    publiclyAccessible: s.optional(s.boolean()),
    statusInfos: s.optional(s.array(s.lazy(() => dbInstanceStatusInfoSchema))),
    storageType: s.optional(s.string()),
    tdeCredentialArn: s.optional(s.string()),
    dbInstancePort: s.optional(s.int()),
    dbClusterIdentifier: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbiResourceId: s.optional(s.string()),
    caCertificateIdentifier: s.optional(s.string()),
    domainMemberships: s.optional(s.array(s.lazy(() => domainMembershipSchema))),
    copyTagsToSnapshot: s.optional(s.boolean()),
    monitoringInterval: s.optional(s.int()),
    enhancedMonitoringResourceArn: s.optional(s.string()),
    monitoringRoleArn: s.optional(s.string()),
    promotionTier: s.optional(s.int()),
    dbInstanceArn: s.optional(s.string()),
    timezone: s.optional(s.string()),
    iamDatabaseAuthenticationEnabled: s.optional(s.boolean()),
    performanceInsightsEnabled: s.optional(s.boolean()),
    performanceInsightsKmsKeyId: s.optional(s.string()),
    enabledCloudwatchLogsExports: s.optional(s.array(s.string())),
    deletionProtection: s.optional(s.boolean()),
    networkType: s.optional(s.string()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      dbInstanceClass: "DBInstanceClass",
      engine: "Engine",
      dbInstanceStatus: "DBInstanceStatus",
      masterUsername: "MasterUsername",
      dbName: "DBName",
      endpoint: "Endpoint",
      allocatedStorage: "AllocatedStorage",
      instanceCreateTime: "InstanceCreateTime",
      preferredBackupWindow: "PreferredBackupWindow",
      backupRetentionPeriod: "BackupRetentionPeriod",
      dbSecurityGroups: "DBSecurityGroups",
      vpcSecurityGroups: "VpcSecurityGroups",
      dbParameterGroups: "DBParameterGroups",
      availabilityZone: "AvailabilityZone",
      dbSubnetGroup: "DBSubnetGroup",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      pendingModifiedValues: "PendingModifiedValues",
      latestRestorableTime: "LatestRestorableTime",
      multiAz: "MultiAZ",
      engineVersion: "EngineVersion",
      autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
      readReplicaSourceDbInstanceIdentifier: "ReadReplicaSourceDBInstanceIdentifier",
      readReplicaDbInstanceIdentifiers: "ReadReplicaDBInstanceIdentifiers",
      readReplicaDbClusterIdentifiers: "ReadReplicaDBClusterIdentifiers",
      licenseModel: "LicenseModel",
      iops: "Iops",
      optionGroupMemberships: "OptionGroupMemberships",
      characterSetName: "CharacterSetName",
      secondaryAvailabilityZone: "SecondaryAvailabilityZone",
      publiclyAccessible: "PubliclyAccessible",
      statusInfos: "StatusInfos",
      storageType: "StorageType",
      tdeCredentialArn: "TdeCredentialArn",
      dbInstancePort: "DbInstancePort",
      dbClusterIdentifier: "DBClusterIdentifier",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbiResourceId: "DbiResourceId",
      caCertificateIdentifier: "CACertificateIdentifier",
      domainMemberships: "DomainMemberships",
      copyTagsToSnapshot: "CopyTagsToSnapshot",
      monitoringInterval: "MonitoringInterval",
      enhancedMonitoringResourceArn: "EnhancedMonitoringResourceArn",
      monitoringRoleArn: "MonitoringRoleArn",
      promotionTier: "PromotionTier",
      dbInstanceArn: "DBInstanceArn",
      timezone: "Timezone",
      iamDatabaseAuthenticationEnabled: "IAMDatabaseAuthenticationEnabled",
      performanceInsightsEnabled: "PerformanceInsightsEnabled",
      performanceInsightsKmsKeyId: "PerformanceInsightsKMSKeyId",
      enabledCloudwatchLogsExports: "EnabledCloudwatchLogsExports",
      deletionProtection: "DeletionProtection",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
