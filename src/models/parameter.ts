import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applyMethodSchema, type ApplyMethod } from "./apply-method.js";

export type Parameter = {
  /** Specifies the name of the parameter. */
  parameterName?: string;
  /** Specifies the value of the parameter. */
  parameterValue?: string;
  /** Provides a description of the parameter. */
  description?: string;
  /** Indicates the source of the parameter value. */
  source?: string;
  /** Specifies the engine specific parameters type. */
  applyType?: string;
  /** Specifies the valid data type for the parameter. */
  dataType?: string;
  /** Specifies the valid range of values for the parameter. */
  allowedValues?: string;
  /**
   * Indicates whether (true) or not (false) the parameter can be modified. Some parameters have
   * security or operational implications that prevent them from being changed.
   */
  isModifiable?: boolean;
  /** The earliest engine version to which the parameter can apply. */
  minimumEngineVersion?: string;
  /** Indicates when to apply parameter updates. */
  applyMethod?: ApplyMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterSchema: Schema<Parameter> = s.object<Parameter>(
  {
    parameterName: s.optional(s.string()),
    parameterValue: s.optional(s.string()),
    description: s.optional(s.string()),
    source: s.optional(s.string()),
    applyType: s.optional(s.string()),
    dataType: s.optional(s.string()),
    allowedValues: s.optional(s.string()),
    isModifiable: s.optional(s.boolean()),
    minimumEngineVersion: s.optional(s.string()),
    applyMethod: s.optional(s.lazy(() => applyMethodSchema)),
    _keysMap: {
      parameterName: "ParameterName",
      parameterValue: "ParameterValue",
      description: "Description",
      source: "Source",
      applyType: "ApplyType",
      dataType: "DataType",
      allowedValues: "AllowedValues",
      isModifiable: "IsModifiable",
      minimumEngineVersion: "MinimumEngineVersion",
      applyMethod: "ApplyMethod",
    },
  },
  { additionalProperties: s.json() },
);
