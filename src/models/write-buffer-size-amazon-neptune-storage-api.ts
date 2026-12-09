import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The WriteBufferSize in effect for this rebuild, as echoed from the original StartIndexRebuild
 * request.
 */
export const WriteBufferSizeAmazonNeptuneStorageApi = {
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type WriteBufferSizeAmazonNeptuneStorageApi =
  | (typeof WriteBufferSizeAmazonNeptuneStorageApi)[keyof typeof WriteBufferSizeAmazonNeptuneStorageApi]
  | (string & {});

export const writeBufferSizeAmazonNeptuneStorageApiSchema: EnumSchema<WriteBufferSizeAmazonNeptuneStorageApi> =
  s.enumOf<WriteBufferSizeAmazonNeptuneStorageApi>(WriteBufferSizeAmazonNeptuneStorageApi);
