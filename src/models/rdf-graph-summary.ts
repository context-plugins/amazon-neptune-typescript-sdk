import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subjectStructureSchema, type SubjectStructure } from "./subject-structure.js";

export type RdfGraphSummary = {
  /** The number of distinct subjects in the graph. */
  numDistinctSubjects?: number;
  /** The number of distinct predicates in the graph. */
  numDistinctPredicates?: number;
  /** The number of quads in the graph. */
  numQuads?: number;
  /** The number of classes in the graph. */
  numClasses?: number;
  /** A list of the classes in the graph. */
  classes?: string[];
  /** "A list of predicates in the graph, along with the predicate counts. */
  predicates?: number[];
  /**
   * This field is only present when the request mode is DETAILED. It contains a list of subject
   * structures.
   */
  subjectStructures?: SubjectStructure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdfGraphSummarySchema: Schema<RdfGraphSummary> = s.object<RdfGraphSummary>(
  {
    numDistinctSubjects: s.optional(s.int()),
    numDistinctPredicates: s.optional(s.int()),
    numQuads: s.optional(s.int()),
    numClasses: s.optional(s.int()),
    classes: s.optional(s.array(s.string())),
    predicates: s.optional(s.array(s.int())),
    subjectStructures: s.optional(s.array(s.lazy(() => subjectStructureSchema))),
  },
  { additionalProperties: s.json() },
);
