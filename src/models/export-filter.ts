import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportFilterElementSchema, type ExportFilterElement } from "./export-filter-element.js";

export type ExportFilter = {
  /**
   * Used to specify filters on a per-label basis for vertices. This allows you to control which
   * vertex labels and properties are included in the export.
   */
  vertexFilter?: Record<string, ExportFilterElement>;
  /**
   * Used to specify filters on a per-label basis for edges. This allows you to control which edge
   * labels and properties are included in the export.
   */
  edgeFilter?: Record<string, ExportFilterElement>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportFilterSchema: Schema<ExportFilter> = s.object<ExportFilter>(
  {
    vertexFilter: s.optional(
      s.record(
        s.string(),
        s.lazy(() => exportFilterElementSchema),
      ),
    ),
    edgeFilter: s.optional(
      s.record(
        s.string(),
        s.lazy(() => exportFilterElementSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
