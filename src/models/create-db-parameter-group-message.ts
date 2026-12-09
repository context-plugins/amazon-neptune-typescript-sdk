import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbParameterGroupMessage = {
  /**
   * The name of the DB parameter group. Constraints: Must be 1 to 255 letters, numbers, or hyphens.
   * First character must be a letter Cannot end with a hyphen or contain two consecutive hyphens
   * This value is stored as a lowercase string.
   */
  dbParameterGroupName: string;
  /**
   * The DB parameter group family name. A DB parameter group can be associated with one and only
   * one DB parameter group family, and can be applied only to a DB instance running a database
   * engine and engine version compatible with that DB parameter group family.
   */
  dbParameterGroupFamily: string;
  /** The description for the DB parameter group. */
  description: string;
  /** The tags to be assigned to the new DB parameter group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbParameterGroupMessageSchema: Schema<CreateDbParameterGroupMessage> =
  s.object<CreateDbParameterGroupMessage>(
    {
      dbParameterGroupName: s.string(),
      dbParameterGroupFamily: s.string(),
      description: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbParameterGroupName: "DBParameterGroupName",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
