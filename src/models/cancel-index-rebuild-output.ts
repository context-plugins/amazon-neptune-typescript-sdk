import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonNeptuneOperationsApiSchema,
  type StatusAmazonNeptuneOperationsApi,
} from "./status-amazon-neptune-operations-api.js";
import { writeBufferSizeSchema, type WriteBufferSize } from "./write-buffer-size.js";

export type CancelIndexRebuildOutput = {
  /** The status of the cancellation request. */
  status: StatusAmazonNeptuneOperationsApi;
  /**
   * The concurrency of the rebuild being cancelled, echoed from the original StartIndexRebuild
   * request.
   */
  concurrency: number;
  /**
   * The WriteBufferSize of the rebuild being cancelled, echoed from the original StartIndexRebuild
   * request.
   */
  writeBufferSize: WriteBufferSize;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelIndexRebuildOutputSchema: Schema<CancelIndexRebuildOutput> =
  s.object<CancelIndexRebuildOutput>(
    {
      status: statusAmazonNeptuneOperationsApiSchema,
      concurrency: s.int(),
      writeBufferSize: writeBufferSizeSchema,
    },
    { additionalProperties: s.json() },
  );
