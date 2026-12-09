import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters
   * in length and can't be prefixed with aws: or rds:. The string can only contain the set of
   * Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex:
   * "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  key?: string;
  /**
   * A value is the optional value of the tag. The string value can be from 1 to 256 Unicode
   * characters in length and can't be prefixed with aws: or rds:. The string can only contain the
   * set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex:
   * "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
