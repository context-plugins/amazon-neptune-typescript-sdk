import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ScopeStartIndexRebuild = {
  All: "ALL",
  Quads: "QUADS",
  Dictionaries: "DICTIONARIES",
} as const;
export type ScopeStartIndexRebuild =
  | (typeof ScopeStartIndexRebuild)[keyof typeof ScopeStartIndexRebuild]
  | (string & {});

export const scopeStartIndexRebuildSchema: EnumSchema<ScopeStartIndexRebuild> =
  s.enumOf<ScopeStartIndexRebuild>(ScopeStartIndexRebuild);
