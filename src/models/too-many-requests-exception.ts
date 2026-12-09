import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TooManyRequestsException = {
  /** A detailed message describing the problem. */
  detailedMessage: string;
  /** The ID of the request that could not be processed for this reason. */
  requestId: string;
  /** The HTTP status code returned with the exception. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tooManyRequestsExceptionSchema: Schema<TooManyRequestsException> =
  s.object<TooManyRequestsException>(
    {
      detailedMessage: s.string(),
      requestId: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
