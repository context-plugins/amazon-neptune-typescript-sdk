import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubjectStructure = {
  /** Number of occurrences of this specific structure. */
  count?: number;
  /** A list of predicates present in this specific structure. */
  predicates?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectStructureSchema: Schema<SubjectStructure> = s.object<SubjectStructure>(
  {
    count: s.optional(s.int()),
    predicates: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
