import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateDbClusterParameterGroupRequest = {
  /** @default "CreateDBClusterParameterGroup" */
  action?: "CreateDBClusterParameterGroup";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /**
   * The name of the DB cluster parameter group. Constraints: Must match the name of an existing
   * DBClusterParameterGroup. This value is stored as a lowercase string.
   */
  dbClusterParameterGroupName: string;
  /**
   * The DB cluster parameter group family name. A DB cluster parameter group can be associated with
   * one and only one DB cluster parameter group family, and can be applied only to a DB cluster
   * running a database engine and engine version compatible with that DB cluster parameter group
   * family.
   */
  dbParameterGroupFamily: string;
  /** The description for the DB cluster parameter group. */
  description: string;
  /** The tags to be assigned to the new DB cluster parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateDbClusterParameterGroupRequestSchema: Schema<ActionCreateDbClusterParameterGroupRequest> =
  s.object<ActionCreateDbClusterParameterGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateDBClusterParameterGroup"), "CreateDBClusterParameterGroup"),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      dbClusterParameterGroupName: s.string(),
      dbParameterGroupFamily: s.string(),
      description: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
