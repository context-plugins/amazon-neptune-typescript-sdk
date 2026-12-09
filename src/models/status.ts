import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the export task. The status is CANCELLING when the export task is
 * cancelled.
 */
export const Status = {
  Initializing: "INITIALIZING",
  Exporting: "EXPORTING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Deleted: "DELETED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
