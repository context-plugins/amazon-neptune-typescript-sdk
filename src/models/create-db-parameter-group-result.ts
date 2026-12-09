import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbParameterGroupSchema, type DbParameterGroup } from "./db-parameter-group.js";

export type CreateDbParameterGroupResult = {
  dbParameterGroup?: DbParameterGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbParameterGroupResultSchema: Schema<CreateDbParameterGroupResult> =
  s.object<CreateDbParameterGroupResult>(
    {
      dbParameterGroup: s.optional(s.lazy(() => dbParameterGroupSchema)),
      _keysMap: {
        dbParameterGroup: "DBParameterGroup",
      },
    },
    { additionalProperties: s.json() },
  );
