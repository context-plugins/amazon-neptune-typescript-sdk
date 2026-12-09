import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidEventSubscriptionStateFault = {
  /** A message describing the details of the problem. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidEventSubscriptionStateFaultSchema: Schema<InvalidEventSubscriptionStateFault> =
  s.object<InvalidEventSubscriptionStateFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
