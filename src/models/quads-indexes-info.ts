import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quadsInfoSchema, type QuadsInfo } from "./quads-info.js";

export type QuadsIndexesInfo = {
  rdf?: QuadsInfo;
  pg?: QuadsInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quadsIndexesInfoSchema: Schema<QuadsIndexesInfo> = s.object<QuadsIndexesInfo>(
  {
    rdf: s.optional(s.lazy(() => quadsInfoSchema)),
    pg: s.optional(s.lazy(() => quadsInfoSchema)),
    _keysMap: {
      rdf: "RDF",
      pg: "PG",
    },
  },
  { additionalProperties: s.json() },
);
