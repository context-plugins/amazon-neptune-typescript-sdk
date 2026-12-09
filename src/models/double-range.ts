import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DoubleRange = {
  /** The minimum value in the range. */
  from?: number;
  /** The maximum value in the range. */
  to?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const doubleRangeSchema: Schema<DoubleRange> = s.object<DoubleRange>(
  {
    from: s.optional(s.float64()),
    to: s.optional(s.float64()),
    _keysMap: {
      from: "From",
      to: "To",
    },
  },
  { additionalProperties: s.json() },
);
