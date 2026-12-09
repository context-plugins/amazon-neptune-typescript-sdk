import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiValueHandlingSchema, type MultiValueHandling } from "./multi-value-handling.js";

export type ExportFilterPropertyAttributes = {
  /**
   * Specifies the data type to use for the property in the exported data (e.g. "String", "Int",
   * "Float"). If a type is not provided, the export process will determine the type. If a given
   * property is present as multiple types (e.g. one vertex has "height" stored as a double, and
   * another edge has it stored as a string), the type will be of Any type, otherwise, it will be
   * the type of the property as present in vertices.
   */
  outputType?: string;
  /**
   * The name of the property as it exists in the original graph data. If not provided, it is
   * assumed that the key matches the desired sourcePropertyName.
   */
  sourcePropertyName?: string;
  /**
   * Specifies how to handle properties that have multiple values. Can be either TO_LIST to export
   * all values as a list, or PICK_FIRST to export the first value encountered. If not specified,
   * the default value is PICK_FIRST.
   */
  multiValueHandling?: MultiValueHandling;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportFilterPropertyAttributesSchema: Schema<ExportFilterPropertyAttributes> =
  s.object<ExportFilterPropertyAttributes>(
    {
      outputType: s.optional(s.string()),
      sourcePropertyName: s.optional(s.string()),
      multiValueHandling: s.optional(s.lazy(() => multiValueHandlingSchema)),
    },
    { additionalProperties: s.json() },
  );
