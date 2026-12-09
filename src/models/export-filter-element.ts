import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportFilterPropertyAttributesSchema,
  type ExportFilterPropertyAttributes,
} from "./export-filter-property-attributes.js";

export type ExportFilterElement = {
  /**
   * Each property is defined by a key-value pair, where the key is the desired output property name
   * (e.g. "name"), and the value is an object.
   */
  properties?: Record<string, ExportFilterPropertyAttributes>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportFilterElementSchema: Schema<ExportFilterElement> = s.object<ExportFilterElement>(
  {
    properties: s.optional(
      s.record(
        s.string(),
        s.lazy(() => exportFilterPropertyAttributesSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
