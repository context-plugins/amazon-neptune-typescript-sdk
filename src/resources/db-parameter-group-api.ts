import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbParameterGroupRequestSchema,
  type ActionCreateDbParameterGroupRequest,
} from "../models/action-create-db-parameter-group-request.js";
import {
  actionDeleteDbParameterGroupRequestSchema,
  type ActionDeleteDbParameterGroupRequest,
} from "../models/action-delete-db-parameter-group-request.js";
import {
  actionDescribeDbParameterGroupsRequestSchema,
  type ActionDescribeDbParameterGroupsRequest,
} from "../models/action-describe-db-parameter-groups-request.js";
import {
  actionModifyDbParameterGroupRequestSchema,
  type ActionModifyDbParameterGroupRequest,
} from "../models/action-modify-db-parameter-group-request.js";
import {
  actionResetDbParameterGroupRequestSchema,
  type ActionResetDbParameterGroupRequest,
} from "../models/action-reset-db-parameter-group-request.js";
import type { Servers } from "../servers.js";

export class DbParameterGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBParameter Group
   *
   * @remarks
   * Creates a new DB parameter group. A DB parameter group is initially created with the default
   * parameters for the database engine used by the DB instance. To provide custom values for any of
   * the parameters, you must modify the group after creating it using ModifyDBParameterGroup. Once
   * you've created a DB parameter group, you need to associate it with your DB instance using
   * ModifyDBInstance. When you associate a new DB parameter group with a running DB instance, you
   * need to reboot the DB instance without failover for the new DB parameter group and associated
   * settings to take effect. After you create a DB parameter group, you should wait at least 5
   * minutes before creating your first DB instance that uses that DB parameter group as the default
   * parameter group. This allows Amazon Neptune to fully complete the create action before the
   * parameter group is used as the default for a new DB instance. This is especially important for
   * parameters that are critical when creating the default database for a DB instance, such as the
   * character set for the default database defined by the character_set_database parameter. You can
   * use the Parameter Groups option of the Amazon Neptune console or the Descr
   *
   * @returns Success
   *
   * @throws {@link DbParameterGroupApi.CreateDbParameterGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbParameterGroup(
    request: DbParameterGroupApi.CreateDbParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbParameterGroupApi.CreateDbParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbParameterGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbParameterGroupApi.CreateDbParameterGroupError,
      },
      options,
    );
  }

  /**
   * Delete DBParameter Group
   *
   * @remarks
   * Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated
   * with any DB instances.
   *
   * @returns Success
   *
   * @throws {@link DbParameterGroupApi.DeleteDbParameterGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbParameterGroup(
    request: DbParameterGroupApi.DeleteDbParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbParameterGroupApi.DeleteDbParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbParameterGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbParameterGroupApi.DeleteDbParameterGroupError,
      },
      options,
    );
  }

  /**
   * Describe DBParameter Groups
   *
   * @remarks
   * Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the
   * list will contain only the description of the specified DB parameter group.
   *
   * @returns Success
   *
   * @throws {@link DbParameterGroupApi.DescribeDbParameterGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbParameterGroups(
    request: DbParameterGroupApi.DescribeDbParameterGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbParameterGroupApi.DescribeDbParameterGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBParameterGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbParameterGroupsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbParameterGroupApi.DescribeDbParameterGroupsError,
      },
      options,
    );
  }

  /**
   * Modify DBParameter Group
   *
   * @remarks
   * Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a
   * list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20
   * parameters can be modified in a single request. Changes to dynamic parameters are applied
   * immediately. Changes to static parameters require a reboot without failover to the DB instance
   * associated with the parameter group before the change can take effect. After you modify a DB
   * parameter group, you should wait at least 5 minutes before creating your first DB instance that
   * uses that DB parameter group as the default parameter group. This allows Amazon Neptune to
   * fully complete the modify action before the parameter group is used as the default for a new DB
   * instance. This is especially important for parameters that are critical when creating the
   * default database for a DB instance, such as the character set for the default database defined
   * by the character_set_database parameter. You can use the Parameter Groups option of the Amazon
   * Neptune console or the DescribeDBParameters command to verify that your DB parameter group has
   * been created or modified.
   *
   * @returns Success
   *
   * @throws {@link DbParameterGroupApi.ModifyDbParameterGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbParameterGroup(
    request: DbParameterGroupApi.ModifyDbParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbParameterGroupApi.ModifyDbParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbParameterGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbParameterGroupApi.ModifyDbParameterGroupError,
      },
      options,
    );
  }

  /**
   * Reset DBParameter Group
   *
   * @remarks
   * Modifies the parameters of a DB parameter group to the engine/system default value. To reset
   * specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset
   * the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters
   * parameters. When resetting the entire group, dynamic parameters are updated immediately and
   * static parameters are set to pending-reboot to take effect on the next DB instance restart or
   * RebootDBInstance request.
   *
   * @returns Success
   *
   * @throws {@link DbParameterGroupApi.ResetDbParameterGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resetDbParameterGroup(
    request: DbParameterGroupApi.ResetDbParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbParameterGroupApi.ResetDbParameterGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ResetDBParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionResetDbParameterGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbParameterGroupApi.ResetDbParameterGroupError,
      },
      options,
    );
  }
}

export namespace DbParameterGroupApi {
  export type CreateDbParameterGroupRequest = {
    body2: ActionCreateDbParameterGroupRequest;
  };

  export class CreateDbParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbParameterGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbParameterGroupRequest = {
    body2: ActionDeleteDbParameterGroupRequest;
  };

  export class DeleteDbParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbParameterGroupsRequest = {
    body2: ActionDescribeDbParameterGroupsRequest;
  };

  export class DescribeDbParameterGroupsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbParameterGroupsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbParameterGroupRequest = {
    body2: ActionModifyDbParameterGroupRequest;
  };

  export class ModifyDbParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ResetDbParameterGroupRequest = {
    body2: ActionResetDbParameterGroupRequest;
  };

  export class ResetDbParameterGroupError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResetDbParameterGroupError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
