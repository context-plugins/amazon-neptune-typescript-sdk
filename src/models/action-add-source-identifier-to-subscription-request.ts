import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAddSourceIdentifierToSubscriptionRequest = {
  /** @default "AddSourceIdentifierToSubscription" */
  action?: "AddSourceIdentifierToSubscription";
  /** @default "2014-10-31" */
  version?: "2014-10-31";
  /** The name of the event notification subscription you want to add a source identifier to. */
  subscriptionName: string;
  /**
   * The identifier of the event source to be added. Constraints: If the source type is a DB
   * instance, then a DBInstanceIdentifier must be supplied. If the source type is a DB security
   * group, a DBSecurityGroupName must be supplied. If the source type is a DB parameter group, a
   * DBParameterGroupName must be supplied. If the source type is a DB snapshot, a
   * DBSnapshotIdentifier must be supplied.
   */
  sourceIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAddSourceIdentifierToSubscriptionRequestSchema: Schema<ActionAddSourceIdentifierToSubscriptionRequest> =
  s.object<ActionAddSourceIdentifierToSubscriptionRequest>(
    {
      action: s.defaulted(
        s.literal("AddSourceIdentifierToSubscription"),
        "AddSourceIdentifierToSubscription",
      ),
      version: s.defaulted(s.literal("2014-10-31"), "2014-10-31"),
      subscriptionName: s.string(),
      sourceIdentifier: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        subscriptionName: "SubscriptionName",
        sourceIdentifier: "SourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
