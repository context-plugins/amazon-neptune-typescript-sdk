import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the export task. */
export const StatusVariantLfgxnf = {
  Initializing: "INITIALIZING",
  Exporting: "EXPORTING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelling: "CANCELLING",
  Cancelled: "CANCELLED",
  Deleted: "DELETED",
} as const;
export type StatusVariantLfgxnf =
  | (typeof StatusVariantLfgxnf)[keyof typeof StatusVariantLfgxnf]
  | (string & {});

export const statusVariantLfgxnfSchema: EnumSchema<StatusVariantLfgxnf> =
  s.enumOf<StatusVariantLfgxnf>(StatusVariantLfgxnf);
