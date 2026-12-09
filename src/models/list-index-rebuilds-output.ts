import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIndexRebuildsOutput = {
  /**
   * A list of unique identifiers for index rebuild operations. Use each ID with the
   * GetIndexRebuildStatus operation to retrieve detailed status information.
   */
  rebuildIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIndexRebuildsOutputSchema: Schema<ListIndexRebuildsOutput> =
  s.object<ListIndexRebuildsOutput>(
    {
      rebuildIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
