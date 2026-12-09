import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NeptuneDbEdgeStructure = {
  /** The number of edges that have this specific structure. */
  count?: number;
  /** A list of edge properties present in this specific structure. */
  edgeProperties?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neptuneDbEdgeStructureSchema: Schema<NeptuneDbEdgeStructure> = s.object<NeptuneDbEdgeStructure>(
  {
    count: s.optional(s.int()),
    edgeProperties: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
