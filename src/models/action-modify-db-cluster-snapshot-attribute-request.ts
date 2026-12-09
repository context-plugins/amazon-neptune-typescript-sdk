import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyDbClusterSnapshotAttributeRequest = {
  /** @default "ModifyDBClusterSnapshotAttribute" */
  action?: "ModifyDBClusterSnapshotAttribute";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The identifier for the DB cluster snapshot to modify the attributes for. */
  dbClusterSnapshotIdentifier: string;
  /**
   * The name of the DB cluster snapshot attribute to modify. To manage authorization for other
   * Amazon accounts to copy or restore a manual DB cluster snapshot, set this value to restore.
   */
  attributeName: string;
  /**
   * A list of DB cluster snapshot attributes to add to the attribute specified by AttributeName. To
   * authorize other Amazon accounts to copy or restore a manual DB cluster snapshot, set this list
   * to include one or more Amazon account IDs, or all to make the manual DB cluster snapshot
   * restorable by any Amazon account. Do not add the all value for any manual DB cluster snapshots
   * that contain private information that you don't want available to all Amazon accounts.
   */
  valuesToAdd?: string[];
  /**
   * A list of DB cluster snapshot attributes to remove from the attribute specified by
   * AttributeName. To remove authorization for other Amazon accounts to copy or restore a manual DB
   * cluster snapshot, set this list to include one or more Amazon account identifiers, or all to
   * remove authorization for any Amazon account to copy or restore the DB cluster snapshot. If you
   * specify all, an Amazon account whose account ID is explicitly added to the restore attribute
   * can still copy or restore a manual DB cluster snapshot.
   */
  valuesToRemove?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyDbClusterSnapshotAttributeRequestSchema: Schema<ActionModifyDbClusterSnapshotAttributeRequest> =
  s.object<ActionModifyDbClusterSnapshotAttributeRequest>(
    {
      action: s.defaulted(s.literal("ModifyDBClusterSnapshotAttribute"), "ModifyDBClusterSnapshotAttribute"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterSnapshotIdentifier: s.string(),
      attributeName: s.string(),
      valuesToAdd: s.optional(s.array(s.string())),
      valuesToRemove: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        attributeName: "AttributeName",
        valuesToAdd: "ValuesToAdd",
        valuesToRemove: "ValuesToRemove",
      },
    },
    { additionalProperties: s.json() },
  );
