import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason that the resource could not be validated. */
export const Reason = {
  ConstraintViolation: "CONSTRAINT_VIOLATION",
  IllegalArgument: "ILLEGAL_ARGUMENT",
  MalformedQuery: "MALFORMED_QUERY",
  QueryCancelled: "QUERY_CANCELLED",
  QueryTooLarge: "QUERY_TOO_LARGE",
  UnsupportedOperation: "UNSUPPORTED_OPERATION",
  BadRequest: "BAD_REQUEST",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
