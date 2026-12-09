import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the rebuild operation. See RebuildStatus for possible values. */
export const StatusStartIndexRebuildOutput = {
  Preparing: "PREPARING",
  Rebuilding: "REBUILDING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
} as const;
export type StatusStartIndexRebuildOutput =
  | (typeof StatusStartIndexRebuildOutput)[keyof typeof StatusStartIndexRebuildOutput]
  | (string & {});

export const statusStartIndexRebuildOutputSchema: EnumSchema<StatusStartIndexRebuildOutput> =
  s.enumOf<StatusStartIndexRebuildOutput>(StatusStartIndexRebuildOutput);
