import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the cancellation request. */
export const StatusAmazonNeptuneOperationsApi = {
  Preparing: "PREPARING",
  Rebuilding: "REBUILDING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
} as const;
export type StatusAmazonNeptuneOperationsApi =
  | (typeof StatusAmazonNeptuneOperationsApi)[keyof typeof StatusAmazonNeptuneOperationsApi]
  | (string & {});

export const statusAmazonNeptuneOperationsApiSchema: EnumSchema<StatusAmazonNeptuneOperationsApi> =
  s.enumOf<StatusAmazonNeptuneOperationsApi>(StatusAmazonNeptuneOperationsApi);
