import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validStorageOptionsSchema, type ValidStorageOptions } from "./valid-storage-options.js";

export type ValidDbInstanceModificationsMessage = {
  /** Valid storage options for your DB instance. */
  storage?: ValidStorageOptions[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validDbInstanceModificationsMessageSchema: Schema<ValidDbInstanceModificationsMessage> =
  s.object<ValidDbInstanceModificationsMessage>(
    {
      storage: s.optional(s.array(s.lazy(() => validStorageOptionsSchema))),
      _keysMap: {
        storage: "Storage",
      },
    },
    { additionalProperties: s.json() },
  );
