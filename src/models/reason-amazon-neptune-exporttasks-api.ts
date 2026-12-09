import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the conflict exception. */
export const ReasonAmazonNeptuneExporttasksApi = {
  ConcurrentModification: "CONCURRENT_MODIFICATION",
} as const;
export type ReasonAmazonNeptuneExporttasksApi =
  | (typeof ReasonAmazonNeptuneExporttasksApi)[keyof typeof ReasonAmazonNeptuneExporttasksApi]
  | (string & {});

export const reasonAmazonNeptuneExporttasksApiSchema: EnumSchema<ReasonAmazonNeptuneExporttasksApi> =
  s.enumOf<ReasonAmazonNeptuneExporttasksApi>(ReasonAmazonNeptuneExporttasksApi);
