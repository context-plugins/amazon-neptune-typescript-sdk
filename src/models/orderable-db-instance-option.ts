import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";

export type OrderableDbInstanceOption = {
  /** The engine type of a DB instance. */
  engine?: string;
  /** The engine version of a DB instance. */
  engineVersion?: string;
  /** The DB instance class for a DB instance. */
  dbInstanceClass?: string;
  /** The license model for a DB instance. */
  licenseModel?: string;
  /** A list of Availability Zones for a DB instance. */
  availabilityZones?: AvailabilityZone[];
  /** Indicates whether a DB instance is Multi-AZ capable. */
  multiAzCapable?: boolean;
  /** Indicates whether a DB instance can have a Read Replica. */
  readReplicaCapable?: boolean;
  /** Indicates whether a DB instance is in a VPC. */
  vpc?: boolean;
  /** Indicates whether a DB instance supports encrypted storage. */
  supportsStorageEncryption?: boolean;
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  storageType?: string;
  /** Indicates whether a DB instance supports provisioned IOPS. */
  supportsIops?: boolean;
  /**
   * Indicates whether a DB instance supports Enhanced Monitoring at intervals from 1 to 60 seconds.
   */
  supportsEnhancedMonitoring?: boolean;
  /** Indicates whether a DB instance supports IAM database authentication. */
  supportsIamDatabaseAuthentication?: boolean;
  /** (Not supported by Neptune) */
  supportsPerformanceInsights?: boolean;
  /** Minimum storage size for a DB instance. */
  minStorageSize?: number;
  /** Maximum storage size for a DB instance. */
  maxStorageSize?: number;
  /** Minimum total provisioned IOPS for a DB instance. */
  minIopsPerDbInstance?: number;
  /** Maximum total provisioned IOPS for a DB instance. */
  maxIopsPerDbInstance?: number;
  /** Minimum provisioned IOPS per GiB for a DB instance. */
  minIopsPerGib?: number;
  /** Maximum provisioned IOPS per GiB for a DB instance. */
  maxIopsPerGib?: number;
  /**
   * A value that indicates whether you can use Neptune global databases with a specific combination
   * of other DB engine attributes.
   */
  supportsGlobalDatabases?: boolean;
  /** The network types supported by the orderable DB instance option. */
  supportedNetworkTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderableDbInstanceOptionSchema: Schema<OrderableDbInstanceOption> =
  s.object<OrderableDbInstanceOption>(
    {
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      dbInstanceClass: s.optional(s.string()),
      licenseModel: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
      multiAzCapable: s.optional(s.boolean()),
      readReplicaCapable: s.optional(s.boolean()),
      vpc: s.optional(s.boolean()),
      supportsStorageEncryption: s.optional(s.boolean()),
      storageType: s.optional(s.string()),
      supportsIops: s.optional(s.boolean()),
      supportsEnhancedMonitoring: s.optional(s.boolean()),
      supportsIamDatabaseAuthentication: s.optional(s.boolean()),
      supportsPerformanceInsights: s.optional(s.boolean()),
      minStorageSize: s.optional(s.int()),
      maxStorageSize: s.optional(s.int()),
      minIopsPerDbInstance: s.optional(s.int()),
      maxIopsPerDbInstance: s.optional(s.int()),
      minIopsPerGib: s.optional(s.float64()),
      maxIopsPerGib: s.optional(s.float64()),
      supportsGlobalDatabases: s.optional(s.boolean()),
      supportedNetworkTypes: s.optional(s.array(s.string())),
      _keysMap: {
        engine: "Engine",
        engineVersion: "EngineVersion",
        dbInstanceClass: "DBInstanceClass",
        licenseModel: "LicenseModel",
        availabilityZones: "AvailabilityZones",
        multiAzCapable: "MultiAZCapable",
        readReplicaCapable: "ReadReplicaCapable",
        vpc: "Vpc",
        supportsStorageEncryption: "SupportsStorageEncryption",
        storageType: "StorageType",
        supportsIops: "SupportsIops",
        supportsEnhancedMonitoring: "SupportsEnhancedMonitoring",
        supportsIamDatabaseAuthentication: "SupportsIAMDatabaseAuthentication",
        supportsPerformanceInsights: "SupportsPerformanceInsights",
        minStorageSize: "MinStorageSize",
        maxStorageSize: "MaxStorageSize",
        minIopsPerDbInstance: "MinIopsPerDbInstance",
        maxIopsPerDbInstance: "MaxIopsPerDbInstance",
        minIopsPerGib: "MinIopsPerGib",
        maxIopsPerGib: "MaxIopsPerGib",
        supportsGlobalDatabases: "SupportsGlobalDatabases",
        supportedNetworkTypes: "SupportedNetworkTypes",
      },
    },
    { additionalProperties: s.json() },
  );
