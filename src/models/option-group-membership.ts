import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OptionGroupMembership = {
  /** Not supported by Neptune. */
  optionGroupName?: string;
  /** Not supported by Neptune. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optionGroupMembershipSchema: Schema<OptionGroupMembership> = s.object<OptionGroupMembership>(
  {
    optionGroupName: s.optional(s.string()),
    status: s.optional(s.string()),
    _keysMap: {
      optionGroupName: "OptionGroupName",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
