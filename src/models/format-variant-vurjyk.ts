import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the export task. */
export const FormatVariantVurjyk = {
  Parquet: "PARQUET",
  Csv: "CSV",
} as const;
export type FormatVariantVurjyk =
  | (typeof FormatVariantVurjyk)[keyof typeof FormatVariantVurjyk]
  | (string & {});

export const formatVariantVurjykSchema: EnumSchema<FormatVariantVurjyk> =
  s.enumOf<FormatVariantVurjyk>(FormatVariantVurjyk);
