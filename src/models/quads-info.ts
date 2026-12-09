import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageMetricsSchema, type StorageMetrics } from "./storage-metrics.js";

export type QuadsInfo = {
  spog?: StorageMetrics;
  pogs?: StorageMetrics;
  gpso?: StorageMetrics;
  osgp?: StorageMetrics;
  pzsog?: StorageMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quadsInfoSchema: Schema<QuadsInfo> = s.object<QuadsInfo>(
  {
    spog: s.optional(s.lazy(() => storageMetricsSchema)),
    pogs: s.optional(s.lazy(() => storageMetricsSchema)),
    gpso: s.optional(s.lazy(() => storageMetricsSchema)),
    osgp: s.optional(s.lazy(() => storageMetricsSchema)),
    pzsog: s.optional(s.lazy(() => storageMetricsSchema)),
    _keysMap: {
      spog: "SPOG",
      pogs: "POGS",
      gpso: "GPSO",
      osgp: "OSGP",
      pzsog: "PZSOG",
    },
  },
  { additionalProperties: s.json() },
);
