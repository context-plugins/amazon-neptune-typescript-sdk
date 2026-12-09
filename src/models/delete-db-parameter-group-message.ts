import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbParameterGroupMessage = {
  /**
   * The name of the DB parameter group. Constraints: Must be the name of an existing DB parameter
   * group You can't delete a default DB parameter group Cannot be associated with any DB instances
   */
  dbParameterGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbParameterGroupMessageSchema: Schema<DeleteDbParameterGroupMessage> =
  s.object<DeleteDbParameterGroupMessage>(
    {
      dbParameterGroupName: s.string(),
      _keysMap: {
        dbParameterGroupName: "DBParameterGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
