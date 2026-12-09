import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonAmazonNeptuneExporttasksApiSchema,
  type ReasonAmazonNeptuneExporttasksApi,
} from "./reason-amazon-neptune-exporttasks-api.js";

export type ConflictException = {
  /** A message describing the problem. */
  message: string;
  /** The reason for the conflict exception. */
  reason?: ReasonAmazonNeptuneExporttasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.string(),
    reason: s.optional(s.lazy(() => reasonAmazonNeptuneExporttasksApiSchema)),
  },
  { additionalProperties: s.json() },
);
