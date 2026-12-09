import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the graph. */
export const StatusCreating = {
  Creating: "CREATING",
  Available: "AVAILABLE",
  Deleting: "DELETING",
  Resetting: "RESETTING",
  Updating: "UPDATING",
  Snapshotting: "SNAPSHOTTING",
  Failed: "FAILED",
  Importing: "IMPORTING",
  Starting: "STARTING",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
} as const;
export type StatusCreating = (typeof StatusCreating)[keyof typeof StatusCreating] | (string & {});

export const statusCreatingSchema: EnumSchema<StatusCreating> = s.enumOf<StatusCreating>(StatusCreating);
