import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";
import {
  statusAmazonNeptuneStorageApiSchema,
  type StatusAmazonNeptuneStorageApi,
} from "./status-amazon-neptune-storage-api.js";
import {
  writeBufferSizeAmazonNeptuneStorageApiSchema,
  type WriteBufferSizeAmazonNeptuneStorageApi,
} from "./write-buffer-size-amazon-neptune-storage-api.js";

export type GetIndexRebuildStatusOutput = {
  /**
   * The current status of the rebuild operation. See RebuildStatus for possible values: PREPARING,
   * REBUILDING, COMPLETED, FAILED, CANCELLING or CANCELLED.
   */
  status: StatusAmazonNeptuneStorageApi;
  /**
   * The scope of the rebuild operation. See Scope for possible values: ALL, QUADS, or DICTIONARIES.
   */
  scope: Scope;
  /**
   * The concurrency in effect for this rebuild, as echoed from the original StartIndexRebuild
   * request.
   */
  concurrency: number;
  /**
   * The WriteBufferSize in effect for this rebuild, as echoed from the original StartIndexRebuild
   * request.
   */
  writeBufferSize: WriteBufferSizeAmazonNeptuneStorageApi;
  /** The ISO-8601 timestamp indicating when the index rebuild operation started. */
  startTime: string;
  /**
   * The percentage of the index rebuild operation that has been completed, expressed as an integer
   * from 0 to 100.
   */
  progressPercentage: number;
  /**
   * The estimated ISO-8601 timestamp for when the index rebuild operation will complete. The
   * estimate may change as the operation progresses.
   */
  estimatedEndTime?: string;
  /**
   * The ISO-8601 timestamp indicating when the index rebuild operation completed. This field is
   * only present when the operation has completed (status is COMPLETED, FAILED, or CANCELLED).
   */
  endTime?: string;
  /**
   * The reason for the failure, if the rebuild operation failed. This field is only populated when
   * the status is FAILED.
   */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIndexRebuildStatusOutputSchema: Schema<GetIndexRebuildStatusOutput> =
  s.object<GetIndexRebuildStatusOutput>(
    {
      status: statusAmazonNeptuneStorageApiSchema,
      scope: scopeSchema,
      concurrency: s.int(),
      writeBufferSize: writeBufferSizeAmazonNeptuneStorageApiSchema,
      startTime: s.string(),
      progressPercentage: s.int(),
      estimatedEndTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      failureReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
