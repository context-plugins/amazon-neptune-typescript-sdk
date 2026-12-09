import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCopyDbClusterParameterGroupRequest = {
  /** @default "CopyDBClusterParameterGroup" */
  action?: "CopyDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier or Amazon Resource Name (ARN) for the source DB cluster parameter group. For
   * information about creating an ARN, see Constructing an Amazon Resource Name (ARN). Constraints:
   * Must specify a valid DB cluster parameter group. Must specify a valid DB cluster parameter
   * group identifier, for example my-db-cluster-param-group, or a valid ARN. The source DB cluster
   * parameter group must be in the same Amazon Region as the copy. Neptune does not support
   * cross-Region copying of parameter groups.
   */
  sourceDbClusterParameterGroupIdentifier: string;
  /**
   * The identifier for the copied DB cluster parameter group. Constraints: Cannot be null, empty,
   * or blank Must contain from 1 to 255 letters, numbers, or hyphens First character must be a
   * letter Cannot end with a hyphen or contain two consecutive hyphens Example:
   * my-cluster-param-group1
   */
  targetDbClusterParameterGroupIdentifier: string;
  /** A description for the copied DB cluster parameter group. */
  targetDbClusterParameterGroupDescription: string;
  /** The tags to be assigned to the copied DB cluster parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyDbClusterParameterGroupRequestSchema: Schema<ActionCopyDbClusterParameterGroupRequest> =
  s.object<ActionCopyDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("CopyDBClusterParameterGroup"), "CopyDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceDbClusterParameterGroupIdentifier: s.string(),
      targetDbClusterParameterGroupIdentifier: s.string(),
      targetDbClusterParameterGroupDescription: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDbClusterParameterGroupIdentifier: "SourceDBClusterParameterGroupIdentifier",
        targetDbClusterParameterGroupIdentifier: "TargetDBClusterParameterGroupIdentifier",
        targetDbClusterParameterGroupDescription: "TargetDBClusterParameterGroupDescription",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
