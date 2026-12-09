import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCopyDbClusterSnapshotRequest = {
  /** @default "CopyDBClusterSnapshot" */
  action?: "CopyDBClusterSnapshot";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier of the DB cluster snapshot to copy. This parameter is not case-sensitive. If the
   * source DB cluster snapshot is in a different region or owned by another account, specify the
   * snapshot ARN. Constraints: Must specify a valid system snapshot in the "available" state.
   * Specify a valid DB snapshot identifier. Example: my-cluster-snapshot1
   */
  sourceDbClusterSnapshotIdentifier: string;
  /**
   * The identifier of the new DB cluster snapshot to create from the source DB cluster snapshot.
   * This parameter is not case-sensitive. Constraints: Must contain from 1 to 63 letters, numbers,
   * or hyphens. First character must be a letter. Cannot end with a hyphen or contain two
   * consecutive hyphens. Example: my-cluster-snapshot2
   */
  targetDbClusterSnapshotIdentifier: string;
  /**
   * The Amazon KMS key ID for an encrypted DB cluster snapshot. The KMS key ID is the Amazon
   * Resource Name (ARN), KMS key identifier, or the KMS key alias for the KMS encryption key. If
   * you copy an encrypted DB cluster snapshot from your Amazon account, you can specify a value for
   * KmsKeyId to encrypt the copy with a new KMS encryption key. If you don't specify a value for
   * KmsKeyId, then the copy of the DB cluster snapshot is encrypted with the same KMS key as the
   * source DB cluster snapshot. If you copy an encrypted DB cluster snapshot that is shared from
   * another Amazon account, then you must speci
   */
  kmsKeyId?: string;
  /** Not currently supported. */
  preSignedUrl?: string;
  /**
   * True to copy all tags from the source DB cluster snapshot to the target DB cluster snapshot,
   * and otherwise false. The default is false.
   */
  copyTags?: boolean;
  /** The tags to assign to the new DB cluster snapshot copy. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyDbClusterSnapshotRequestSchema: Schema<ActionCopyDbClusterSnapshotRequest> =
  s.object<ActionCopyDbClusterSnapshotRequest>(
    {
      action: s.defaulted(s.literal("CopyDBClusterSnapshot"), "CopyDBClusterSnapshot"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceDbClusterSnapshotIdentifier: s.string(),
      targetDbClusterSnapshotIdentifier: s.string(),
      kmsKeyId: s.optional(s.string()),
      preSignedUrl: s.optional(s.string()),
      copyTags: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDbClusterSnapshotIdentifier: "SourceDBClusterSnapshotIdentifier",
        targetDbClusterSnapshotIdentifier: "TargetDBClusterSnapshotIdentifier",
        kmsKeyId: "KmsKeyId",
        preSignedUrl: "PreSignedUrl",
        copyTags: "CopyTags",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
