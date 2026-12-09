import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  actionAddSourceIdentifierToSubscriptionRequestSchema,
  type ActionAddSourceIdentifierToSubscriptionRequest,
} from "../models/action-add-source-identifier-to-subscription-request.js";
import {
  actionCopyDbClusterParameterGroupRequestSchema,
  type ActionCopyDbClusterParameterGroupRequest,
} from "../models/action-copy-db-cluster-parameter-group-request.js";
import {
  actionCopyDbClusterSnapshotRequestSchema,
  type ActionCopyDbClusterSnapshotRequest,
} from "../models/action-copy-db-cluster-snapshot-request.js";
import {
  actionCopyDbParameterGroupRequestSchema,
  type ActionCopyDbParameterGroupRequest,
} from "../models/action-copy-db-parameter-group-request.js";
import {
  actionDeleteDbSubnetGroupRequestSchema,
  type ActionDeleteDbSubnetGroupRequest,
} from "../models/action-delete-db-subnet-group-request.js";
import {
  actionDescribeDbClusterParametersRequestSchema,
  type ActionDescribeDbClusterParametersRequest,
} from "../models/action-describe-db-cluster-parameters-request.js";
import {
  actionDescribeDbClusterSnapshotAttributesRequestSchema,
  type ActionDescribeDbClusterSnapshotAttributesRequest,
} from "../models/action-describe-db-cluster-snapshot-attributes-request.js";
import {
  actionDescribeDbParametersRequestSchema,
  type ActionDescribeDbParametersRequest,
} from "../models/action-describe-db-parameters-request.js";
import {
  actionDescribeEngineDefaultClusterParametersRequestSchema,
  type ActionDescribeEngineDefaultClusterParametersRequest,
} from "../models/action-describe-engine-default-cluster-parameters-request.js";
import {
  actionDescribeEngineDefaultParametersRequestSchema,
  type ActionDescribeEngineDefaultParametersRequest,
} from "../models/action-describe-engine-default-parameters-request.js";
import {
  actionDescribeEventCategoriesRequestSchema,
  type ActionDescribeEventCategoriesRequest,
} from "../models/action-describe-event-categories-request.js";
import {
  actionDescribeOrderableDbInstanceOptionsRequestSchema,
  type ActionDescribeOrderableDbInstanceOptionsRequest,
} from "../models/action-describe-orderable-db-instance-options-request.js";
import {
  actionDescribeValidDbInstanceModificationsRequestSchema,
  type ActionDescribeValidDbInstanceModificationsRequest,
} from "../models/action-describe-valid-db-instance-modifications-request.js";
import {
  actionFailoverDbClusterRequestSchema,
  type ActionFailoverDbClusterRequest,
} from "../models/action-failover-db-cluster-request.js";
import {
  actionFailoverGlobalClusterRequestSchema,
  type ActionFailoverGlobalClusterRequest,
} from "../models/action-failover-global-cluster-request.js";
import {
  actionModifyDbClusterSnapshotAttributeRequestSchema,
  type ActionModifyDbClusterSnapshotAttributeRequest,
} from "../models/action-modify-db-cluster-snapshot-attribute-request.js";
import {
  actionModifyDbSubnetGroupRequestSchema,
  type ActionModifyDbSubnetGroupRequest,
} from "../models/action-modify-db-subnet-group-request.js";
import {
  actionPromoteReadReplicaDbClusterRequestSchema,
  type ActionPromoteReadReplicaDbClusterRequest,
} from "../models/action-promote-read-replica-db-cluster-request.js";
import {
  actionRebootDbInstanceRequestSchema,
  type ActionRebootDbInstanceRequest,
} from "../models/action-reboot-db-instance-request.js";
import {
  actionRemoveFromGlobalClusterRequestSchema,
  type ActionRemoveFromGlobalClusterRequest,
} from "../models/action-remove-from-global-cluster-request.js";
import {
  actionRemoveSourceIdentifierFromSubscriptionRequestSchema,
  type ActionRemoveSourceIdentifierFromSubscriptionRequest,
} from "../models/action-remove-source-identifier-from-subscription-request.js";
import {
  actionRemoveTagsFromResourceRequestSchema,
  type ActionRemoveTagsFromResourceRequest,
} from "../models/action-remove-tags-from-resource-request.js";
import {
  actionSwitchoverGlobalClusterRequestSchema,
  type ActionSwitchoverGlobalClusterRequest,
} from "../models/action-switchover-global-cluster-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  cancelIndexRebuildOutputSchema,
  type CancelIndexRebuildOutput,
} from "../models/cancel-index-rebuild-output.js";
import {
  cancelledByMaintenanceExceptionSchema,
  type CancelledByMaintenanceException,
} from "../models/cancelled-by-maintenance-exception.js";
import {
  clientTimeoutExceptionSchema,
  type ClientTimeoutException,
} from "../models/client-timeout-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  constraintViolationExceptionSchema,
  type ConstraintViolationException,
} from "../models/constraint-violation-exception.js";
import {
  deletePropertygraphStatisticsOutputSchema,
  type DeletePropertygraphStatisticsOutput,
} from "../models/delete-propertygraph-statistics-output.js";
import {
  executeFastResetOutputSchema,
  type ExecuteFastResetOutput,
} from "../models/execute-fast-reset-output.js";
import {
  getGraphSummaryOutputSchema,
  type GetGraphSummaryOutput,
} from "../models/get-graph-summary-output.js";
import {
  getPropertygraphSummaryOutputSchema,
  type GetPropertygraphSummaryOutput,
} from "../models/get-propertygraph-summary-output.js";
import {
  getRdfGraphSummaryOutputSchema,
  type GetRdfGraphSummaryOutput,
} from "../models/get-rdf-graph-summary-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  methodNotAllowedExceptionSchema,
  type MethodNotAllowedException,
} from "../models/method-not-allowed-exception.js";
import { modeVariantVcfqqeSchema, type ModeVariantVcfqqe } from "../models/mode-variant-vcfqqe.js";
import { modeSchema, type Mode } from "../models/mode.js";
import {
  neptuneDbAccessDeniedExceptionSchema,
  type NeptuneDbAccessDeniedException,
} from "../models/neptune-db-access-denied-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serverShutdownExceptionSchema,
  type ServerShutdownException,
} from "../models/server-shutdown-exception.js";
import { startGraphOutputSchema, type StartGraphOutput } from "../models/start-graph-output.js";
import { stopGraphOutputSchema, type StopGraphOutput } from "../models/stop-graph-output.js";
import { systemRequestSchema, type SystemRequest } from "../models/system-request.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  validationExceptionAmazonNeptuneExporttasksApiSchema,
  type ValidationExceptionAmazonNeptuneExporttasksApi,
} from "../models/validation-exception-amazon-neptune-exporttasks-api.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Source Identifier To Subscription
   *
   * @remarks
   * Adds a source identifier to an existing event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddSourceIdentifierToSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addSourceIdentifierToSubscription(
    request: Operations.AddSourceIdentifierToSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddSourceIdentifierToSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddSourceIdentifierToSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionAddSourceIdentifierToSubscriptionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddSourceIdentifierToSubscriptionError,
      },
      options,
    );
  }

  /**
   * Cancel Index Rebuild
   *
   * @remarks
   * Cancels an in-progress index rebuild operation. When invoking this operation in a Neptune
   * cluster that has IAM authentication enabled, the IAM user or role making the request must have
   * a policy attached that allows the neptune-db:CancelIndexRebuild IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelIndexRebuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelIndexRebuild(
    request: Operations.CancelIndexRebuildRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelIndexRebuildOutput, Operations.CancelIndexRebuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi(
          "/storage/indexes/rebuilds/{rebuildId}/cancel",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "rebuildId", value: request.rebuildId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelIndexRebuildOutputSchema },
        errorFactory: Operations.CancelIndexRebuildError,
      },
      options,
    );
  }

  /**
   * Copy DBCluster Parameter Group
   *
   * @remarks
   * Copies the specified DB cluster parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyDbClusterParameterGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyDbClusterParameterGroup(
    request: Operations.CopyDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCopyDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyDbClusterParameterGroupError,
      },
      options,
    );
  }

  /**
   * Copy DBCluster Snapshot
   *
   * @remarks
   * Copies a snapshot of a DB cluster. To copy a DB cluster snapshot from a shared manual DB
   * cluster snapshot, SourceDBClusterSnapshotIdentifier must be the Amazon Resource Name (ARN) of
   * the shared DB cluster snapshot.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyDbClusterSnapshotError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyDbClusterSnapshot(
    request: Operations.CopyDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyDbClusterSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyDbClusterSnapshotRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyDbClusterSnapshotError,
      },
      options,
    );
  }

  /**
   * Copy DBParameter Group
   *
   * @remarks
   * Copies the specified DB parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.CopyDbParameterGroupError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  copyDbParameterGroup(
    request: Operations.CopyDbParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CopyDbParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CopyDBParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCopyDbParameterGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CopyDbParameterGroupError,
      },
      options,
    );
  }

  /**
   * Delete DBSubnet Group
   *
   * @remarks
   * Deletes a DB subnet group. The specified database subnet group must not be associated with any
   * DB instances.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteDbSubnetGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbSubnetGroup(
    request: Operations.DeleteDbSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteDbSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbSubnetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteDbSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Delete Propertygraph Statistics
   *
   * @remarks
   * Deletes statistics for Gremlin and openCypher (property graph) data. When invoking this
   * operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making
   * the request must have a policy attached that allows the neptune-db:DeleteStatistics IAM action
   * in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePropertygraphStatisticsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePropertygraphStatistics(
    options?: RequestOptions,
  ): ApiPromise<DeletePropertygraphStatisticsOutput, Operations.DeletePropertygraphStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/propertygraph/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deletePropertygraphStatisticsOutputSchema },
        errorFactory: Operations.DeletePropertygraphStatisticsError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Parameters
   *
   * @remarks
   * Returns the detailed parameter list for a particular DB cluster parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDbClusterParametersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterParameters(
    request: Operations.DescribeDbClusterParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDbClusterParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbClusterParametersRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDbClusterParametersError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Snapshot Attributes
   *
   * @remarks
   * Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster
   * snapshot. When sharing snapshots with other Amazon accounts,
   * DescribeDBClusterSnapshotAttributes returns the restore attribute and a list of IDs for the
   * Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If all
   * is included in the list of values for the restore attribute, then the manual DB cluster
   * snapshot is public and can be copied or restored by all Amazon accounts. To add or remove
   * access for an Amazon account to copy or restore a manual DB cluster snapshot, or to make the
   * manual DB cluster snapshot public or private, use the ModifyDBClusterSnapshotAttribute API
   * action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDbClusterSnapshotAttributesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterSnapshotAttributes(
    request: Operations.DescribeDbClusterSnapshotAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDbClusterSnapshotAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterSnapshotAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeDbClusterSnapshotAttributesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDbClusterSnapshotAttributesError,
      },
      options,
    );
  }

  /**
   * Describe DBParameters
   *
   * @remarks
   * Returns the detailed parameter list for a particular DB parameter group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeDbParametersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbParameters(
    request: Operations.DescribeDbParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeDbParametersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeDbParametersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeDbParametersError,
      },
      options,
    );
  }

  /**
   * Describe Engine Default Cluster Parameters
   *
   * @remarks
   * Returns the default engine and system parameter information for the cluster database engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEngineDefaultClusterParameters(
    request: Operations.DescribeEngineDefaultClusterParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEngineDefaultClusterParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeEngineDefaultClusterParametersRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Engine Default Parameters
   *
   * @remarks
   * Returns the default engine and system parameter information for the specified database engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEngineDefaultParameters(
    request: Operations.DescribeEngineDefaultParametersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEngineDefaultParameters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeEngineDefaultParametersRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Event Categories
   *
   * @remarks
   * Displays a list of categories for all event source types, or, if specified, for a specified
   * source type.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEventCategories(
    request: Operations.DescribeEventCategoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEventCategories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeEventCategoriesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Orderable DBInstance Options
   *
   * @remarks
   * Returns a list of orderable DB instance options for the specified engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrderableDbInstanceOptions(
    request: Operations.DescribeOrderableDbInstanceOptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeOrderableDBInstanceOptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeOrderableDbInstanceOptionsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Valid DBInstance Modifications
   *
   * @remarks
   * You can call DescribeValidDBInstanceModifications to learn what modifications you can make to
   * your DB instance. You can use this information when you call ModifyDBInstance.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeValidDbInstanceModificationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeValidDbInstanceModifications(
    request: Operations.DescribeValidDbInstanceModificationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeValidDbInstanceModificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeValidDBInstanceModifications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeValidDbInstanceModificationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeValidDbInstanceModificationsError,
      },
      options,
    );
  }

  /**
   * Execute Fast Reset
   *
   * @remarks
   * The fast reset REST API lets you reset a Neptune graph quicky and easily, removing all of its
   * data. Neptune fast reset is a two-step process. First you call ExecuteFastReset with action set
   * to initiateDatabaseReset. This returns a UUID token which you then include when calling
   * ExecuteFastReset again with action set to performDatabaseReset. See Empty an Amazon Neptune DB
   * cluster using the fast reset API. When invoking this operation in a Neptune cluster that has
   * IAM authentication enabled, the IAM user or role making the request must have a policy attached
   * that allows the neptune-db:ResetDatabase IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.ExecuteFastResetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeFastReset(
    request: Operations.ExecuteFastResetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteFastResetOutput, Operations.ExecuteFastResetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/system"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => systemRequestSchema)) },
      },
      {
        success: { kind: "json", schema: executeFastResetOutputSchema },
        errorFactory: Operations.ExecuteFastResetError,
      },
      options,
    );
  }

  /**
   * Failover DBCluster
   *
   * @remarks
   * Forces a failover for a DB cluster. A failover for a DB cluster promotes one of the Read
   * Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster
   * writer). Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the
   * primary instance fails. You can force a failover when you want to simulate a failure of a
   * primary instance for testing. Because each instance in a DB cluster has its own endpoint
   * address, you will need to clean up and re-establish any existing connections that use those
   * endpoint addresses when the failover is complete.
   *
   * @returns Success
   *
   * @throws {@link Operations.FailoverDbClusterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  failoverDbCluster(
    request: Operations.FailoverDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.FailoverDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=FailoverDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionFailoverDbClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.FailoverDbClusterError,
      },
      options,
    );
  }

  /**
   * Failover Global Cluster
   *
   * @remarks
   * Initiates the failover process for a Neptune global database. A failover for a Neptune global
   * database promotes one of secondary read-only DB clusters to be the primary DB cluster and
   * demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the
   * role of the current primary DB cluster and the selected target secondary DB cluster are
   * switched. The selected secondary DB cluster assumes full read/write capabilities for the
   * Neptune global database. This action applies only to Neptune global databases. This action is
   * only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and
   * no region-wide outages, to test disaster recovery scenarios or to reconfigure the global
   * database topology.
   *
   * @returns Success
   *
   * @throws {@link Operations.FailoverGlobalClusterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  failoverGlobalCluster(
    request: Operations.FailoverGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.FailoverGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=FailoverGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionFailoverGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.FailoverGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Get Graph Summary
   *
   * @remarks
   * Gets a graph summary for a property graph.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetGraphSummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGraphSummary(
    request: Operations.GetGraphSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetGraphSummaryOutput, Operations.GetGraphSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/summary"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [],
        query: [{ name: "mode", value: request.mode, schema: s.optional(s.lazy(() => modeSchema)) }],
        headers: [{ name: "graphIdentifier", value: request.graphIdentifier, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getGraphSummaryOutputSchema },
        errorFactory: Operations.GetGraphSummaryError,
      },
      options,
    );
  }

  /**
   * Get Propertygraph Summary
   *
   * @remarks
   * Gets a graph summary for a property graph. When invoking this operation in a Neptune cluster
   * that has IAM authentication enabled, the IAM user or role making the request must have a policy
   * attached that allows the neptune-db:GetGraphSummary IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPropertygraphSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPropertygraphSummary(
    request: Operations.GetPropertygraphSummaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPropertygraphSummaryOutput, Operations.GetPropertygraphSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/propertygraph/statistics/summary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "mode", value: request.mode, schema: s.optional(s.lazy(() => modeVariantVcfqqeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPropertygraphSummaryOutputSchema },
        errorFactory: Operations.GetPropertygraphSummaryError,
      },
      options,
    );
  }

  /**
   * Get RDFGraph Summary
   *
   * @remarks
   * Gets a graph summary for an RDF graph. When invoking this operation in a Neptune cluster that
   * has IAM authentication enabled, the IAM user or role making the request must have a policy
   * attached that allows the neptune-db:GetGraphSummary IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRdfGraphSummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRdfGraphSummary(
    request: Operations.GetRdfGraphSummaryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetRdfGraphSummaryOutput, Operations.GetRdfGraphSummaryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/rdf/statistics/summary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "mode", value: request.mode, schema: s.optional(s.lazy(() => modeVariantVcfqqeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRdfGraphSummaryOutputSchema },
        errorFactory: Operations.GetRdfGraphSummaryError,
      },
      options,
    );
  }

  /**
   * Modify DBCluster Snapshot Attribute
   *
   * @remarks
   * Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster
   * snapshot. To share a manual DB cluster snapshot with other Amazon accounts, specify restore as
   * the AttributeName and use the ValuesToAdd parameter to add a list of IDs of the Amazon accounts
   * that are authorized to restore the manual DB cluster snapshot. Use the value all to make the
   * manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon
   * accounts. Do not add the all value for any manual DB cluster snapshots that contain private
   * information that you don't want available to all Amazon accounts. If a manual DB cluster
   * snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon
   * account IDs for the ValuesToAdd parameter. You can't use all as a value for that parameter in
   * this case. To view which Amazon accounts have access to copy or restore a manual DB cluster
   * snapshot, or whether a manual DB cluster snapshot public or private, use the
   * DescribeDBClusterSnapshotAttributes API action.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyDbClusterSnapshotAttributeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbClusterSnapshotAttribute(
    request: Operations.ModifyDbClusterSnapshotAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyDbClusterSnapshotAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBClusterSnapshotAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionModifyDbClusterSnapshotAttributeRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyDbClusterSnapshotAttributeError,
      },
      options,
    );
  }

  /**
   * Modify DBSubnet Group
   *
   * @remarks
   * Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at
   * least two AZs in the Amazon Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyDbSubnetGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbSubnetGroup(
    request: Operations.ModifyDbSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyDbSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbSubnetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyDbSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Promote Read Replica DBCluster
   *
   * @remarks
   * Not supported.
   *
   * @returns Success
   *
   * @throws {@link Operations.PromoteReadReplicaDbClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  promoteReadReplicaDbCluster(
    request: Operations.PromoteReadReplicaDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PromoteReadReplicaDbClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PromoteReadReplicaDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionPromoteReadReplicaDbClusterRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PromoteReadReplicaDbClusterError,
      },
      options,
    );
  }

  /**
   * Reboot DBInstance
   *
   * @remarks
   * You might need to reboot your DB instance, usually for maintenance reasons. For example, if you
   * make certain modifications, or if you change the DB parameter group associated with the DB
   * instance, you must reboot the instance for the changes to take effect. Rebooting a DB instance
   * restarts the database engine service. Rebooting a DB instance results in a momentary outage,
   * during which the DB instance status is set to rebooting.
   *
   * @returns Success
   *
   * @throws {@link Operations.RebootDbInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootDbInstance(
    request: Operations.RebootDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootDbInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RebootDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRebootDbInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RebootDbInstanceError,
      },
      options,
    );
  }

  /**
   * Remove From Global Cluster
   *
   * @remarks
   * Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a
   * normal standalone cluster with read-write capability instead of being read-only, and no longer
   * receives data from the primary cluster.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveFromGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeFromGlobalCluster(
    request: Operations.RemoveFromGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveFromGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveFromGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveFromGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveFromGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Remove Source Identifier From Subscription
   *
   * @remarks
   * Removes a source identifier from an existing event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveSourceIdentifierFromSubscriptionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeSourceIdentifierFromSubscription(
    request: Operations.RemoveSourceIdentifierFromSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveSourceIdentifierFromSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveSourceIdentifierFromSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionRemoveSourceIdentifierFromSubscriptionRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveSourceIdentifierFromSubscriptionError,
      },
      options,
    );
  }

  /**
   * Remove Tags From Resource
   *
   * @remarks
   * Removes metadata tags from an Amazon Neptune resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveTagsFromResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeTagsFromResource(
    request: Operations.RemoveTagsFromResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveTagsFromResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveTagsFromResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveTagsFromResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveTagsFromResourceError,
      },
      options,
    );
  }

  /**
   * Start Graph
   *
   * @remarks
   * Starts the specific graph.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartGraphError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startGraph(
    request: Operations.StartGraphRequest,
    options?: RequestOptions,
  ): ApiPromise<StartGraphOutput, Operations.StartGraphError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/graphs/{graphIdentifier}/start"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [{ name: "graphIdentifier", value: request.graphIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: startGraphOutputSchema },
        errorFactory: Operations.StartGraphError,
      },
      options,
    );
  }

  /**
   * Stop Graph
   *
   * @remarks
   * Stops the specific graph.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopGraphError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopGraph(
    request: Operations.StopGraphRequest,
    options?: RequestOptions,
  ): ApiPromise<StopGraphOutput, Operations.StopGraphError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/graphs/{graphIdentifier}/stop"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [{ name: "graphIdentifier", value: request.graphIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopGraphOutputSchema },
        errorFactory: Operations.StopGraphError,
      },
      options,
    );
  }

  /**
   * Switchover Global Cluster
   *
   * @remarks
   * Switches over the specified secondary DB cluster to be the new primary DB cluster in the global
   * database cluster. Switchover operations were previously called "managed planned failovers."
   * Promotes the specified secondary cluster to assume full read/write capabilities and demotes the
   * current primary cluster to a secondary (read-only) cluster, maintaining the original
   * replication topology. All secondary clusters are synchronized with the primary at the beginning
   * of the process so the new primary continues operations for the global database without losing
   * any data. Your database is unavailable for a short time while the primary and selected
   * secondary clusters are assuming their new roles. This operation is intended for controlled
   * environments, for operations such as "regional rotation" or to fall back to the original
   * primary after a global database failover.
   *
   * @returns Success
   *
   * @throws {@link Operations.SwitchoverGlobalClusterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  switchoverGlobalCluster(
    request: Operations.SwitchoverGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SwitchoverGlobalClusterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SwitchoverGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSwitchoverGlobalClusterRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SwitchoverGlobalClusterError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds tags to the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the specified tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddSourceIdentifierToSubscriptionRequest = {
    body2: ActionAddSourceIdentifierToSubscriptionRequest;
  };

  export class AddSourceIdentifierToSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddSourceIdentifierToSubscriptionError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CancelIndexRebuildRequest = {
    /** The unique identifier of the index rebuild job to cancel. */
    rebuildId: string;
  };

  export class CancelIndexRebuildError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"cancelledByMaintenanceException", CancelledByMaintenanceException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelIndexRebuildError> = [
      {
        on: 403,
        kind: "neptuneDbAccessDeniedException",
        decode: { kind: "json", schema: neptuneDbAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "cancelledByMaintenanceException",
        decode: { kind: "json", schema: cancelledByMaintenanceExceptionSchema },
      },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 400,
        kind: "constraintViolationException",
        decode: { kind: "json", schema: constraintViolationExceptionSchema },
      },
      {
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type CopyDbClusterParameterGroupRequest = {
    body2: ActionCopyDbClusterParameterGroupRequest;
  };

  export class CopyDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyDbClusterParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CopyDbClusterSnapshotRequest = {
    body2: ActionCopyDbClusterSnapshotRequest;
  };

  export class CopyDbClusterSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyDbClusterSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CopyDbParameterGroupRequest = {
    body2: ActionCopyDbParameterGroupRequest;
  };

  export class CopyDbParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CopyDbParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbSubnetGroupRequest = {
    body2: ActionDeleteDbSubnetGroupRequest;
  };

  export class DeleteDbSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbSubnetGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export class DeletePropertygraphStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePropertygraphStatisticsError> = [
      {
        on: 403,
        kind: "neptuneDbAccessDeniedException",
        decode: { kind: "json", schema: neptuneDbAccessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DescribeDbClusterParametersRequest = {
    body2: ActionDescribeDbClusterParametersRequest;
  };

  export class DescribeDbClusterParametersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterParametersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterSnapshotAttributesRequest = {
    body2: ActionDescribeDbClusterSnapshotAttributesRequest;
  };

  export class DescribeDbClusterSnapshotAttributesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterSnapshotAttributesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbParametersRequest = {
    body2: ActionDescribeDbParametersRequest;
  };

  export class DescribeDbParametersError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbParametersError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEngineDefaultClusterParametersRequest = {
    body2: ActionDescribeEngineDefaultClusterParametersRequest;
  };

  export type DescribeEngineDefaultParametersRequest = {
    body2: ActionDescribeEngineDefaultParametersRequest;
  };

  export type DescribeEventCategoriesRequest = {
    body2: ActionDescribeEventCategoriesRequest;
  };

  export type DescribeOrderableDbInstanceOptionsRequest = {
    body2: ActionDescribeOrderableDbInstanceOptionsRequest;
  };

  export type DescribeValidDbInstanceModificationsRequest = {
    body2: ActionDescribeValidDbInstanceModificationsRequest;
  };

  export class DescribeValidDbInstanceModificationsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeValidDbInstanceModificationsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteFastResetRequest = {
    body?: SystemRequest;
  };

  export class ExecuteFastResetError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"serverShutdownException", ServerShutdownException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteFastResetError> = [
      {
        on: 403,
        kind: "neptuneDbAccessDeniedException",
        decode: { kind: "json", schema: neptuneDbAccessDeniedExceptionSchema },
      },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 400,
        kind: "constraintViolationException",
        decode: { kind: "json", schema: constraintViolationExceptionSchema },
      },
      {
        on: 405,
        kind: "methodNotAllowedException",
        decode: { kind: "json", schema: methodNotAllowedExceptionSchema },
      },
      {
        on: 500,
        kind: "serverShutdownException",
        decode: { kind: "json", schema: serverShutdownExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type FailoverDbClusterRequest = {
    body2: ActionFailoverDbClusterRequest;
  };

  export class FailoverDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<FailoverDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type FailoverGlobalClusterRequest = {
    body2: ActionFailoverGlobalClusterRequest;
  };

  export class FailoverGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<FailoverGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetGraphSummaryRequest = {
    /** The summary mode can take one of two values: basic (the default), and detailed. */
    mode?: Mode;
    /** The unique identifier of the Neptune Analytics graph. */
    graphIdentifier: string;
  };

  export class GetGraphSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGraphSummaryError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "validationExceptionAmazonNeptuneExporttasksApi",
        decode: { kind: "json", schema: validationExceptionAmazonNeptuneExporttasksApiSchema },
      },
    ];
  }

  export type GetPropertygraphSummaryRequest = {
    /** Mode can take one of two values: BASIC (the default), and DETAILED. */
    mode?: ModeVariantVcfqqe;
  };

  export class GetPropertygraphSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPropertygraphSummaryError> = [
      {
        on: 403,
        kind: "neptuneDbAccessDeniedException",
        decode: { kind: "json", schema: neptuneDbAccessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetRdfGraphSummaryRequest = {
    /** Mode can take one of two values: BASIC (the default), and DETAILED. */
    mode?: ModeVariantVcfqqe;
  };

  export class GetRdfGraphSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRdfGraphSummaryError> = [
      {
        on: 403,
        kind: "neptuneDbAccessDeniedException",
        decode: { kind: "json", schema: neptuneDbAccessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ModifyDbClusterSnapshotAttributeRequest = {
    body2: ActionModifyDbClusterSnapshotAttributeRequest;
  };

  export class ModifyDbClusterSnapshotAttributeError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbClusterSnapshotAttributeError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbSubnetGroupRequest = {
    body2: ActionModifyDbSubnetGroupRequest;
  };

  export class ModifyDbSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type PromoteReadReplicaDbClusterRequest = {
    body2: ActionPromoteReadReplicaDbClusterRequest;
  };

  export class PromoteReadReplicaDbClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PromoteReadReplicaDbClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootDbInstanceRequest = {
    body2: ActionRebootDbInstanceRequest;
  };

  export class RebootDbInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootDbInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveFromGlobalClusterRequest = {
    body2: ActionRemoveFromGlobalClusterRequest;
  };

  export class RemoveFromGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveFromGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveSourceIdentifierFromSubscriptionRequest = {
    body2: ActionRemoveSourceIdentifierFromSubscriptionRequest;
  };

  export class RemoveSourceIdentifierFromSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveSourceIdentifierFromSubscriptionError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsFromResourceRequest = {
    body2: ActionRemoveTagsFromResourceRequest;
  };

  export class RemoveTagsFromResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsFromResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StartGraphRequest = {
    /** The unique identifier of the Neptune Analytics graph. */
    graphIdentifier: string;
  };

  export class StartGraphError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<StartGraphError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "validationExceptionAmazonNeptuneExporttasksApi",
        decode: { kind: "json", schema: validationExceptionAmazonNeptuneExporttasksApiSchema },
      },
    ];
  }

  export type StopGraphRequest = {
    /** The unique identifier of the Neptune Analytics graph. */
    graphIdentifier: string;
  };

  export class StopGraphError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<StopGraphError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "validationExceptionAmazonNeptuneExporttasksApi",
        decode: { kind: "json", schema: validationExceptionAmazonNeptuneExporttasksApiSchema },
      },
    ];
  }

  export type SwitchoverGlobalClusterRequest = {
    body2: ActionSwitchoverGlobalClusterRequest;
  };

  export class SwitchoverGlobalClusterError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SwitchoverGlobalClusterError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequest = {
    /** ARN of the resource for which tags need to be added. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "validationExceptionAmazonNeptuneExporttasksApi",
        decode: { kind: "json", schema: validationExceptionAmazonNeptuneExporttasksApiSchema },
      },
    ];
  }

  export type UntagResourceRequest = {
    /** ARN of the resource whose tag needs to be removed. */
    resourceArn: string;
    /** Tag keys for the tags to be removed. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "validationExceptionAmazonNeptuneExporttasksApi",
        decode: { kind: "json", schema: validationExceptionAmazonNeptuneExporttasksApiSchema },
      },
    ];
  }
}
