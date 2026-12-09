import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { doubleRangeSchema, type DoubleRange } from "./double-range.js";
import { rangeSchema, type Range } from "./range.js";

export type ValidStorageOptions = {
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  storageType?: string;
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  storageSize?: Range[];
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  provisionedIops?: Range[];
  /** Not applicable. In Neptune the storage type is managed at the DB Cluster level. */
  iopsToStorageRatio?: DoubleRange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validStorageOptionsSchema: Schema<ValidStorageOptions> = s.object<ValidStorageOptions>(
  {
    storageType: s.optional(s.string()),
    storageSize: s.optional(s.array(s.lazy(() => rangeSchema))),
    provisionedIops: s.optional(s.array(s.lazy(() => rangeSchema))),
    iopsToStorageRatio: s.optional(s.array(s.lazy(() => doubleRangeSchema))),
    _keysMap: {
      storageType: "StorageType",
      storageSize: "StorageSize",
      provisionedIops: "ProvisionedIops",
      iopsToStorageRatio: "IopsToStorageRatio",
    },
  },
  { additionalProperties: s.json() },
);
