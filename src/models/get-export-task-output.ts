import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportFilterSchema, type ExportFilter } from "./export-filter.js";
import { exportTaskDetailsSchema, type ExportTaskDetails } from "./export-task-details.js";
import { formatVariantVurjykSchema, type FormatVariantVurjyk } from "./format-variant-vurjyk.js";
import {
  parquetTypeVariantVtecygSchema,
  type ParquetTypeVariantVtecyg,
} from "./parquet-type-variant-vtecyg.js";
import { statusVariantLfgxnfSchema, type StatusVariantLfgxnf } from "./status-variant-lfgxnf.js";

export type GetExportTaskOutput = {
  /** The source graph identifier of the export task. */
  graphId: string;
  /** The ARN of the IAM role that will allow data to be exported to the destination. */
  roleArn: string;
  /** The unique identifier of the export task. */
  taskId: string;
  /** The current status of the export task. */
  status: StatusVariantLfgxnf;
  /** The format of the export task. */
  format: FormatVariantVurjyk;
  /** The Amazon S3 URI of the export task where data will be exported. */
  destination: string;
  /** The KMS key identifier of the export task. */
  kmsKeyIdentifier: string;
  /** The parquet type of the export task. */
  parquetType?: ParquetTypeVariantVtecyg;
  /** The reason that the export task has this status value. */
  statusReason?: string;
  exportTaskDetails?: ExportTaskDetails;
  exportFilter?: ExportFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExportTaskOutputSchema: Schema<GetExportTaskOutput> = s.object<GetExportTaskOutput>(
  {
    graphId: s.string(),
    roleArn: s.string(),
    taskId: s.string(),
    status: statusVariantLfgxnfSchema,
    format: formatVariantVurjykSchema,
    destination: s.string(),
    kmsKeyIdentifier: s.string(),
    parquetType: s.optional(s.lazy(() => parquetTypeVariantVtecygSchema)),
    statusReason: s.optional(s.string()),
    exportTaskDetails: s.optional(s.lazy(() => exportTaskDetailsSchema)),
    exportFilter: s.optional(s.lazy(() => exportFilterSchema)),
  },
  { additionalProperties: s.json() },
);
