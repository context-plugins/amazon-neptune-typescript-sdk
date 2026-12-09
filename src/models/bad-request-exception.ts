import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BadRequestException = {
  /** A detailed message describing the problem. */
  detailedMessage: string;
  /** The ID of the bad request. */
  requestId: string;
  /** The HTTP status code returned with the exception. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const badRequestExceptionSchema: Schema<BadRequestException> = s.object<BadRequestException>(
  {
    detailedMessage: s.string(),
    requestId: s.string(),
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
