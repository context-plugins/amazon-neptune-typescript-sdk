import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type EngineDefaults = {
  /**
   * Specifies the name of the DB parameter group family that the engine default parameters apply
   * to.
   */
  dbParameterGroupFamily?: string;
  /**
   * An optional pagination token provided by a previous EngineDefaults request. If this parameter
   * is specified, the response includes only records beyond the marker, up to the value specified
   * by MaxRecords .
   */
  marker?: string;
  /** Contains a list of engine default parameters. */
  parameters?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineDefaultsSchema: Schema<EngineDefaults> = s.object<EngineDefaults>(
  {
    dbParameterGroupFamily: s.optional(s.string()),
    marker: s.optional(s.string()),
    parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
    _keysMap: {
      dbParameterGroupFamily: "DBParameterGroupFamily",
      marker: "Marker",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
