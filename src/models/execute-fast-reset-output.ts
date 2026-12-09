import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fastResetTokenSchema, type FastResetToken } from "./fast-reset-token.js";

export type ExecuteFastResetOutput = {
  /**
   * The status is only returned for the performDatabaseReset action, and indicates whether or not
   * the fast reset rquest is accepted.
   */
  status: string;
  payload?: FastResetToken;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeFastResetOutputSchema: Schema<ExecuteFastResetOutput> = s.object<ExecuteFastResetOutput>(
  {
    status: s.string(),
    payload: s.optional(s.lazy(() => fastResetTokenSchema)),
  },
  { additionalProperties: s.json() },
);
