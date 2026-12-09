import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCopyDbParameterGroupRequest = {
  /** @default "CopyDBParameterGroup" */
  action?: "CopyDBParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The identifier or ARN for the source DB parameter group. For information about creating an ARN,
   * see Constructing an Amazon Resource Name (ARN). Constraints: Must specify a valid DB parameter
   * group. Must specify a valid DB parameter group identifier, for example my-db-param-group, or a
   * valid ARN. The source DB parameter group must be in the same Amazon Region as the copy. Neptune
   * does not support cross-Region copying of parameter groups.
   */
  sourceDbParameterGroupIdentifier: string;
  /**
   * The identifier for the copied DB parameter group. Constraints: Cannot be null, empty, or blank.
   * Must contain from 1 to 255 letters, numbers, or hyphens. First character must be a letter.
   * Cannot end with a hyphen or contain two consecutive hyphens. Example: my-db-parameter-group
   */
  targetDbParameterGroupIdentifier: string;
  /** A description for the copied DB parameter group. */
  targetDbParameterGroupDescription: string;
  /** The tags to be assigned to the copied DB parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCopyDbParameterGroupRequestSchema: Schema<ActionCopyDbParameterGroupRequest> =
  s.object<ActionCopyDbParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("CopyDBParameterGroup"), "CopyDBParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      sourceDbParameterGroupIdentifier: s.string(),
      targetDbParameterGroupIdentifier: s.string(),
      targetDbParameterGroupDescription: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        sourceDbParameterGroupIdentifier: "SourceDBParameterGroupIdentifier",
        targetDbParameterGroupIdentifier: "TargetDBParameterGroupIdentifier",
        targetDbParameterGroupDescription: "TargetDBParameterGroupDescription",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
