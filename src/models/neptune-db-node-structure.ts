import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NeptuneDbNodeStructure = {
  /** Number of nodes that have this specific structure. */
  count?: number;
  /** A list of the node properties present in this specific structure. */
  nodeProperties?: string[];
  /** A list of distinct outgoing edge labels present in this specific structure. */
  distinctOutgoingEdgeLabels?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neptuneDbNodeStructureSchema: Schema<NeptuneDbNodeStructure> = s.object<NeptuneDbNodeStructure>(
  {
    count: s.optional(s.int()),
    nodeProperties: s.optional(s.array(s.string())),
    distinctOutgoingEdgeLabels: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
