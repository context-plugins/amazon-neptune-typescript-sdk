import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";
import { parquetTypeSchema, type ParquetType } from "./parquet-type.js";
import { statusSchema, type Status } from "./status.js";

export type CancelExportTaskOutput = {
  /** The source graph identifier of the cancelled export task. */
  graphId: string;
  /** The ARN of the IAM role that will allow the exporting of data to the destination. */
  roleArn: string;
  /** The unique identifier of the export task. */
  taskId: string;
  /**
   * The current status of the export task. The status is CANCELLING when the export task is
   * cancelled.
   */
  status: Status;
  /** The format of the cancelled export task. */
  format: Format;
  /** The Amazon S3 URI of the cancelled export task where data will be exported to. */
  destination: string;
  /** The KMS key identifier of the cancelled export task. */
  kmsKeyIdentifier: string;
  /** The parquet type of the cancelled export task. */
  parquetType?: ParquetType;
  /** The reason that the export task has this status value. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelExportTaskOutputSchema: Schema<CancelExportTaskOutput> = s.object<CancelExportTaskOutput>(
  {
    graphId: s.string(),
    roleArn: s.string(),
    taskId: s.string(),
    status: statusSchema,
    format: formatSchema,
    destination: s.string(),
    kmsKeyIdentifier: s.string(),
    parquetType: s.optional(s.lazy(() => parquetTypeSchema)),
    statusReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
