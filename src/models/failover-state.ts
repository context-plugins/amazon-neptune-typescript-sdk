import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusFailoverStateSchema, type StatusFailoverState } from "./status-failover-state.js";

export type FailoverState = {
  /**
   * The current status of the global cluster. Possible values are as follows: pending  The service
   * received a request to switch over or fail over the global cluster. The global cluster's primary
   * DB cluster and the specified secondary DB cluster are being verified before the operation
   * starts. failing-over  Neptune is promoting the chosen secondary Neptune DB cluster to become
   * the new primary DB cluster to fail over the global cluster. cancelling  The request to switch
   * over or fail over the global cluster was cancelled and the primary Neptune DB cluster and the
   * selected secondary Neptune DB clust
   */
  status?: StatusFailoverState;
  /**
   * The Amazon Resource Name (ARN) of the Neptune DB cluster that is currently being demoted, and
   * which is associated with this state.
   */
  fromDbClusterArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the Neptune DB cluster that is currently being promoted, and
   * which is associated with this state.
   */
  toDbClusterArn?: string;
  /**
   * Indicates whether the operation is a global switchover or a global failover. If data loss is
   * allowed, then the operation is a global failover. Otherwise, it's a switchover.
   */
  isDataLossAllowed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failoverStateSchema: Schema<FailoverState> = s.object<FailoverState>(
  {
    status: s.optional(s.lazy(() => statusFailoverStateSchema)),
    fromDbClusterArn: s.optional(s.string()),
    toDbClusterArn: s.optional(s.string()),
    isDataLossAllowed: s.optional(s.boolean()),
    _keysMap: {
      status: "Status",
      fromDbClusterArn: "FromDbClusterArn",
      toDbClusterArn: "ToDbClusterArn",
      isDataLossAllowed: "IsDataLossAllowed",
    },
  },
  { additionalProperties: s.json() },
);
