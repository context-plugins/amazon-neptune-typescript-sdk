import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The WriteBufferSize of the rebuild being cancelled, echoed from the original StartIndexRebuild
 * request.
 */
export const WriteBufferSize = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type WriteBufferSize = (typeof WriteBufferSize)[keyof typeof WriteBufferSize] | (string & {});

export const writeBufferSizeSchema: EnumSchema<WriteBufferSize> = s.enumOf<WriteBufferSize>(WriteBufferSize);
