import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NeptuneDbResourceNotFoundExceptionError = {
  /** A detailed message describing the problem. */
  detailedMessage: string;
  /** The ID of the request in question. */
  requestId: string;
  /** The HTTP status code returned with the exception. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neptuneDbResourceNotFoundExceptionErrorSchema: Schema<NeptuneDbResourceNotFoundExceptionError> =
  s.object<NeptuneDbResourceNotFoundExceptionError>(
    {
      detailedMessage: s.string(),
      requestId: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
