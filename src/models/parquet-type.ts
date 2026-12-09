import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The parquet type of the cancelled export task. */
export const ParquetType = {
  Columnar: "COLUMNAR",
} as const;
export type ParquetType = (typeof ParquetType)[keyof typeof ParquetType] | (string & {});

export const parquetTypeSchema: EnumSchema<ParquetType> = s.enumOf<ParquetType>(ParquetType);
