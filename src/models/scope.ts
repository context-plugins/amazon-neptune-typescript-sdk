import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of the rebuild operation. See Scope for possible values: ALL, QUADS, or DICTIONARIES.
 */
export const Scope = {
  All: "ALL",
  Quads: "QUADS",
  Dictionaries: "DICTIONARIES",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
