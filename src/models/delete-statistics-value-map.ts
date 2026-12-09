import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStatisticsValueMap = {
  /** The current status of the statistics. */
  active?: boolean;
  /** The ID of the statistics generation run that is currently occurring. */
  statisticsId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStatisticsValueMapSchema: Schema<DeleteStatisticsValueMap> =
  s.object<DeleteStatisticsValueMap>(
    {
      active: s.optional(s.boolean()),
      statisticsId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
