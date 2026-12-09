import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbClusterParameterGroupRequestSchema,
  type ActionCreateDbClusterParameterGroupRequest,
} from "../models/action-create-db-cluster-parameter-group-request.js";
import {
  actionDeleteDbClusterParameterGroupRequestSchema,
  type ActionDeleteDbClusterParameterGroupRequest,
} from "../models/action-delete-db-cluster-parameter-group-request.js";
import {
  actionDescribeDbClusterParameterGroupsRequestSchema,
  type ActionDescribeDbClusterParameterGroupsRequest,
} from "../models/action-describe-db-cluster-parameter-groups-request.js";
import {
  actionModifyDbClusterParameterGroupRequestSchema,
  type ActionModifyDbClusterParameterGroupRequest,
} from "../models/action-modify-db-cluster-parameter-group-request.js";
import {
  actionResetDbClusterParameterGroupRequestSchema,
  type ActionResetDbClusterParameterGroupRequest,
} from "../models/action-reset-db-cluster-parameter-group-request.js";
import type { Servers } from "../servers.js";

export class DbClusterParameterGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBCluster Parameter Group
   *
   * @remarks
   * Creates a new DB cluster parameter group. Parameters in a DB cluster parameter group apply to
   * all of the instances in a DB cluster. A DB cluster parameter group is initially created with
   * the default parameters for the database engine used by instances in the DB cluster. To provide
   * custom values for any of the parameters, you must modify the group after creating it using
   * ModifyDBClusterParameterGroup. Once you've created a DB cluster parameter group, you need to
   * associate it with your DB cluster using ModifyDBCluster. When you associate a new DB cluster
   * parameter group with a running DB cluster, you need to reboot the DB instances in the DB
   * cluster without failover for the new DB cluster parameter group and associated settings to take
   * effect. After you create a DB cluster parameter group, you should wait at least 5 minutes
   * before creating your first DB cluster that uses that DB cluster parameter group as the default
   * parameter group. This allows Amazon Neptune to fully complete the create action before the DB
   * cluster parameter group is used as the default for a new DB cluster. This is especially
   * important for parameters that are critical when creating the default database for a DB cl
   *
   * @returns Success
   *
   * @throws {@link DbClusterParameterGroupApi.CreateDbClusterParameterGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbClusterParameterGroup(
    request: DbClusterParameterGroupApi.CreateDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterParameterGroupApi.CreateDbClusterParameterGroupError,
      },
      options,
    );
  }

  /**
   * Delete DBCluster Parameter Group
   *
   * @remarks
   * Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted
   * can't be associated with any DB clusters.
   *
   * @returns Success
   *
   * @throws {@link DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbClusterParameterGroup(
    request: DbClusterParameterGroupApi.DeleteDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Parameter Groups
   *
   * @remarks
   * Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName
   * parameter is specified, the list will contain only the description of the specified DB cluster
   * parameter group.
   *
   * @returns Success
   *
   * @throws {@link DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterParameterGroups(
    request: DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterParameterGroups"),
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
              schema: actionDescribeDbClusterParameterGroupsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError,
      },
      options,
    );
  }

  /**
   * Modify DBCluster Parameter Group
   *
   * @remarks
   * Modifies the parameters of a DB cluster parameter group. To modify more than one parameter,
   * submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20
   * parameters can be modified in a single request. Changes to dynamic parameters are applied
   * immediately. Changes to static parameters require a reboot without failover to the DB cluster
   * associated with the parameter group before the change can take effect. After you create a DB
   * cluster parameter group, you should wait at least 5 minutes before creating your first DB
   * cluster that uses that DB cluster parameter group as the default parameter group. This allows
   * Amazon Neptune to fully complete the create action before the parameter group is used as the
   * default for a new DB cluster. This is especially important for parameters that are critical
   * when creating the default database for a DB cluster, such as the character set for the default
   * database defined by the character_set_database parameter. You can use the Parameter Groups
   * option of the Amazon Neptune console or the DescribeDBClusterParameters command to verify that
   * your DB cluster parameter group has been created or modified.
   *
   * @returns Success
   *
   * @throws {@link DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbClusterParameterGroup(
    request: DbClusterParameterGroupApi.ModifyDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError,
      },
      options,
    );
  }

  /**
   * Reset DBCluster Parameter Group
   *
   * @remarks
   * Modifies the parameters of a DB cluster parameter group to the default value. To reset specific
   * parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire
   * DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters
   * parameters. When resetting the entire group, dynamic parameters are updated immediately and
   * static parameters are set to pending-reboot to take effect on the next DB instance restart or
   * RebootDBInstance request. You must call RebootDBInstance for every DB instance in your DB
   * cluster that you want the updated static parameter to apply to.
   *
   * @returns Success
   *
   * @throws {@link DbClusterParameterGroupApi.ResetDbClusterParameterGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetDbClusterParameterGroup(
    request: DbClusterParameterGroupApi.ResetDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionResetDbClusterParameterGroupRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterParameterGroupApi.ResetDbClusterParameterGroupError,
      },
      options,
    );
  }
}

export namespace DbClusterParameterGroupApi {
  export type CreateDbClusterParameterGroupRequest = {
    body2: ActionCreateDbClusterParameterGroupRequest;
  };

  export class CreateDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbClusterParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbClusterParameterGroupRequest = {
    body2: ActionDeleteDbClusterParameterGroupRequest;
  };

  export class DeleteDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbClusterParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterParameterGroupsRequest = {
    body2: ActionDescribeDbClusterParameterGroupsRequest;
  };

  export class DescribeDbClusterParameterGroupsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterParameterGroupsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbClusterParameterGroupRequest = {
    body2: ActionModifyDbClusterParameterGroupRequest;
  };

  export class ModifyDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbClusterParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResetDbClusterParameterGroupRequest = {
    body2: ActionResetDbClusterParameterGroupRequest;
  };

  export class ResetDbClusterParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResetDbClusterParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
