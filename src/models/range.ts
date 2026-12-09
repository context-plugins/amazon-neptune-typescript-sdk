import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Range = {
  /** The minimum value in the range. */
  from?: number;
  /** The maximum value in the range. */
  to?: number;
  /**
   * The step value for the range. For example, if you have a range of 5,000 to 10,000, with a step
   * value of 1,000, the valid values start at 5,000 and step up by 1,000. Even though 7,500 is
   * within the range, it isn't a valid value for the range. The valid values are 5,000, 6,000,
   * 7,000, 8,000...
   */
  step?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeSchema: Schema<Range> = s.object<Range>(
  {
    from: s.optional(s.int()),
    to: s.optional(s.int()),
    step: s.optional(s.int()),
    _keysMap: {
      from: "From",
      to: "To",
      step: "Step",
    },
  },
  { additionalProperties: s.json() },
);
