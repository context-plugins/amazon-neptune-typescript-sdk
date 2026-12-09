import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbParameterGroupNameMessage = {
  /** Provides the name of the DB parameter group. */
  dbParameterGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbParameterGroupNameMessageSchema: Schema<DbParameterGroupNameMessage> =
  s.object<DbParameterGroupNameMessage>(
    {
      dbParameterGroupName: s.optional(s.string()),
      _keysMap: {
        dbParameterGroupName: "DBParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
