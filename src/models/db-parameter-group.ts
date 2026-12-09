import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbParameterGroup = {
  /** Provides the name of the DB parameter group. */
  dbParameterGroupName?: string;
  /**
   * Provides the name of the DB parameter group family that this DB parameter group is compatible
   * with.
   */
  dbParameterGroupFamily?: string;
  /** Provides the customer-specified description for this DB parameter group. */
  description?: string;
  /** The Amazon Resource Name (ARN) for the DB parameter group. */
  dbParameterGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbParameterGroupSchema: Schema<DbParameterGroup> = s.object<DbParameterGroup>(
  {
    dbParameterGroupName: s.optional(s.string()),
    dbParameterGroupFamily: s.optional(s.string()),
    description: s.optional(s.string()),
    dbParameterGroupArn: s.optional(s.string()),
    _keysMap: {
      dbParameterGroupName: "DBParameterGroupName",
      dbParameterGroupFamily: "DBParameterGroupFamily",
      description: "Description",
      dbParameterGroupArn: "DBParameterGroupArn",
    },
  },
  { additionalProperties: s.json() },
);
