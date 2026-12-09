import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonConstraintviolationSchema,
  type ReasonConstraintviolation,
} from "./reason-constraintviolation.js";

export type ValidationExceptionErrorAmazonNeptuneExporttasksApi = {
  /** A message describing the problem. */
  message: string;
  /** The reason that the resource could not be validated. */
  reason?: ReasonConstraintviolation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorAmazonNeptuneExporttasksApiSchema: Schema<ValidationExceptionErrorAmazonNeptuneExporttasksApi> =
  s.object<ValidationExceptionErrorAmazonNeptuneExporttasksApi>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonConstraintviolationSchema)),
    },
    { additionalProperties: s.json() },
  );
