import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EdgeStructure = {
  /** The number of instances of the edge in the graph. */
  count?: number;
  /** A list of the properties associated with the edge. */
  edgeProperties?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const edgeStructureSchema: Schema<EdgeStructure> = s.object<EdgeStructure>(
  {
    count: s.optional(s.int()),
    edgeProperties: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
