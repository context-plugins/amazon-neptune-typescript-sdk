import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NodeStructure = {
  /** The number of instances of this node. */
  count?: number;
  /** Properties associated with this node. */
  nodeProperties?: string[];
  /** The outgoing edge labels associated with this node. */
  distinctOutgoingEdgeLabels?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeStructureSchema: Schema<NodeStructure> = s.object<NodeStructure>(
  {
    count: s.optional(s.int()),
    nodeProperties: s.optional(s.array(s.string())),
    distinctOutgoingEdgeLabels: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
