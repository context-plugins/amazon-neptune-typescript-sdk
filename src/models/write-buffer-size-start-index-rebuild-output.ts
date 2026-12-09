import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The WriteBufferSize applied to this rebuild. See the WriteBufferSize enum for possible values.
 */
export const WriteBufferSizeStartIndexRebuildOutput = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type WriteBufferSizeStartIndexRebuildOutput =
  | (typeof WriteBufferSizeStartIndexRebuildOutput)[keyof typeof WriteBufferSizeStartIndexRebuildOutput]
  | (string & {});

export const writeBufferSizeStartIndexRebuildOutputSchema: EnumSchema<WriteBufferSizeStartIndexRebuildOutput> =
  s.enumOf<WriteBufferSizeStartIndexRebuildOutput>(WriteBufferSizeStartIndexRebuildOutput);
