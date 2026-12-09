import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of the rebuild operation that was requested. See Scope for possible values: ALL, QUADS,
 * or DICTIONARIES.
 */
export const ScopeStartIndexRebuildOutput = {
  All: "ALL",
  Quads: "QUADS",
  Dictionaries: "DICTIONARIES",
} as const;
export type ScopeStartIndexRebuildOutput =
  | (typeof ScopeStartIndexRebuildOutput)[keyof typeof ScopeStartIndexRebuildOutput]
  | (string & {});

export const scopeStartIndexRebuildOutputSchema: EnumSchema<ScopeStartIndexRebuildOutput> =
  s.enumOf<ScopeStartIndexRebuildOutput>(ScopeStartIndexRebuildOutput);
