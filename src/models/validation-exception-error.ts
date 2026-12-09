import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type ValidationExceptionError = {
  /** A message describing the problem. */
  message: string;
  /** The reason that the resource could not be validated. */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionErrorSchema: Schema<ValidationExceptionError> =
  s.object<ValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonSchema)),
    },
    { additionalProperties: s.json() },
  );
