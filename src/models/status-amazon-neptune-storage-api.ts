import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the rebuild operation. See RebuildStatus for possible values: PREPARING,
 * REBUILDING, COMPLETED, FAILED, CANCELLING or CANCELLED.
 */
export const StatusAmazonNeptuneStorageApi = {
  Preparing: "PREPARING",
  Rebuilding: "REBUILDING",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
} as const;
export type StatusAmazonNeptuneStorageApi =
  | (typeof StatusAmazonNeptuneStorageApi)[keyof typeof StatusAmazonNeptuneStorageApi]
  | (string & {});

export const statusAmazonNeptuneStorageApiSchema: EnumSchema<StatusAmazonNeptuneStorageApi> =
  s.enumOf<StatusAmazonNeptuneStorageApi>(StatusAmazonNeptuneStorageApi);
