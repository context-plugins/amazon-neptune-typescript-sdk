import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportFilterSchema, type ExportFilter } from "./export-filter.js";
import { formatVariantVurjykSchema, type FormatVariantVurjyk } from "./format-variant-vurjyk.js";
import {
  parquetTypeVariantVtecygSchema,
  type ParquetTypeVariantVtecyg,
} from "./parquet-type-variant-vtecyg.js";

export type ExporttasksRequest = {
  /** The source graph identifier of the export task. */
  graphIdentifier: string;
  /** The ARN of the IAM role that will allow data to be exported to the destination. */
  roleArn: string;
  /** The format of the export task. */
  format: FormatVariantVurjyk;
  /** The Amazon S3 URI where data will be exported to. */
  destination: string;
  /** The KMS key identifier of the export task. */
  kmsKeyIdentifier: string;
  /** The parquet type of the export task. */
  parquetType?: ParquetTypeVariantVtecyg;
  exportFilter?: ExportFilter;
  /** Tags to be applied to the export task. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exporttasksRequestSchema: Schema<ExporttasksRequest> = s.object<ExporttasksRequest>(
  {
    graphIdentifier: s.string(),
    roleArn: s.string(),
    format: formatVariantVurjykSchema,
    destination: s.string(),
    kmsKeyIdentifier: s.string(),
    parquetType: s.optional(s.lazy(() => parquetTypeVariantVtecygSchema)),
    exportFilter: s.optional(s.lazy(() => exportFilterSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
