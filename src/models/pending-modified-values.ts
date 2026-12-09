import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pendingCloudwatchLogsExportsSchema,
  type PendingCloudwatchLogsExports,
} from "./pending-cloudwatch-logs-exports.js";

export type PendingModifiedValues = {
  /**
   * Contains the new DBInstanceClass for the DB instance that will be applied or is currently being
   * applied.
   */
  dbInstanceClass?: string;
  /**
   * Contains the new AllocatedStorage size for the DB instance that will be applied or is currently
   * being applied.
   */
  allocatedStorage?: number;
  /** Not supported by Neptune. */
  masterUserPassword?: string;
  /** Specifies the pending port for the DB instance. */
  port?: number;
  /** Specifies the pending number of days for which automated backups are retained. */
  backupRetentionPeriod?: number;
  /** Indicates that the Single-AZ DB instance is to change to a Multi-AZ deployment. */
  multiAz?: boolean;
  /** Indicates the database engine version. */
  engineVersion?: string;
  /** Not supported by Neptune. */
  licenseModel?: string;
  /**
   * Specifies the new Provisioned IOPS value for the DB instance that will be applied or is
   * currently being applied.
   */
  iops?: number;
  /**
   * Contains the new DBInstanceIdentifier for the DB instance that will be applied or is currently
   * being applied.
   */
  dbInstanceIdentifier?: string;
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  storageType?: string;
  /** Specifies the identifier of the CA certificate for the DB instance. */
  caCertificateIdentifier?: string;
  /** The new DB subnet group for the DB instance. */
  dbSubnetGroupName?: string;
  pendingCloudwatchLogsExports?: PendingCloudwatchLogsExports;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pendingModifiedValuesSchema: Schema<PendingModifiedValues> = s.object<PendingModifiedValues>(
  {
    dbInstanceClass: s.optional(s.string()),
    allocatedStorage: s.optional(s.int()),
    masterUserPassword: s.optional(s.string()),
    port: s.optional(s.int()),
    backupRetentionPeriod: s.optional(s.int()),
    multiAz: s.optional(s.boolean()),
    engineVersion: s.optional(s.string()),
    licenseModel: s.optional(s.string()),
    iops: s.optional(s.int()),
    dbInstanceIdentifier: s.optional(s.string()),
    storageType: s.optional(s.string()),
    caCertificateIdentifier: s.optional(s.string()),
    dbSubnetGroupName: s.optional(s.string()),
    pendingCloudwatchLogsExports: s.optional(s.lazy(() => pendingCloudwatchLogsExportsSchema)),
    _keysMap: {
      dbInstanceClass: "DBInstanceClass",
      allocatedStorage: "AllocatedStorage",
      masterUserPassword: "MasterUserPassword",
      port: "Port",
      backupRetentionPeriod: "BackupRetentionPeriod",
      multiAz: "MultiAZ",
      engineVersion: "EngineVersion",
      licenseModel: "LicenseModel",
      iops: "Iops",
      dbInstanceIdentifier: "DBInstanceIdentifier",
      storageType: "StorageType",
      caCertificateIdentifier: "CACertificateIdentifier",
      dbSubnetGroupName: "DBSubnetGroupName",
      pendingCloudwatchLogsExports: "PendingCloudwatchLogsExports",
    },
  },
  { additionalProperties: s.json() },
);
