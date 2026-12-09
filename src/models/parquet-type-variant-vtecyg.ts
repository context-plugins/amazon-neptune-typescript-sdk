import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The parquet type of the export task. */
export const ParquetTypeVariantVtecyg = {
  Columnar: "COLUMNAR",
} as const;
export type ParquetTypeVariantVtecyg =
  | (typeof ParquetTypeVariantVtecyg)[keyof typeof ParquetTypeVariantVtecyg]
  | (string & {});

export const parquetTypeVariantVtecygSchema: EnumSchema<ParquetTypeVariantVtecyg> =
  s.enumOf<ParquetTypeVariantVtecyg>(ParquetTypeVariantVtecyg);
