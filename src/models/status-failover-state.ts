import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the global cluster. Possible values are as follows: pending  The service
 * received a request to switch over or fail over the global cluster. The global cluster's primary
 * DB cluster and the specified secondary DB cluster are being verified before the operation starts.
 * failing-over  Neptune is promoting the chosen secondary Neptune DB cluster to become the new
 * primary DB cluster to fail over the global cluster. cancelling  The request to switch over or
 * fail over the global cluster was cancelled and the primary Neptune DB cluster and the selected
 * secondary Neptune DB clust
 */
export const StatusFailoverState = {
  Pending: "pending",
  FailingOver: "failing-over",
  Cancelling: "cancelling",
} as const;
export type StatusFailoverState =
  | (typeof StatusFailoverState)[keyof typeof StatusFailoverState]
  | (string & {});

export const statusFailoverStateSchema: EnumSchema<StatusFailoverState> =
  s.enumOf<StatusFailoverState>(StatusFailoverState);
