import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WriteBufferSizeStartIndexRebuild = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type WriteBufferSizeStartIndexRebuild =
  | (typeof WriteBufferSizeStartIndexRebuild)[keyof typeof WriteBufferSizeStartIndexRebuild]
  | (string & {});

export const writeBufferSizeStartIndexRebuildSchema: EnumSchema<WriteBufferSizeStartIndexRebuild> =
  s.enumOf<WriteBufferSizeStartIndexRebuild>(WriteBufferSizeStartIndexRebuild);
