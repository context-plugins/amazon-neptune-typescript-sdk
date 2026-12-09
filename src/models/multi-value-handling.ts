import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how to handle properties that have multiple values. Can be either TO_LIST to export all
 * values as a list, or PICK_FIRST to export the first value encountered. If not specified, the
 * default value is PICK_FIRST.
 */
export const MultiValueHandling = {
  ToList: "TO_LIST",
  PickFirst: "PICK_FIRST",
} as const;
export type MultiValueHandling = (typeof MultiValueHandling)[keyof typeof MultiValueHandling] | (string & {});

export const multiValueHandlingSchema: EnumSchema<MultiValueHandling> =
  s.enumOf<MultiValueHandling>(MultiValueHandling);
