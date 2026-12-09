import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateDbClusterEndpointRequestSchema,
  type ActionCreateDbClusterEndpointRequest,
} from "../models/action-create-db-cluster-endpoint-request.js";
import {
  actionDeleteDbClusterEndpointRequestSchema,
  type ActionDeleteDbClusterEndpointRequest,
} from "../models/action-delete-db-cluster-endpoint-request.js";
import {
  actionDescribeDbClusterEndpointsRequestSchema,
  type ActionDescribeDbClusterEndpointsRequest,
} from "../models/action-describe-db-cluster-endpoints-request.js";
import {
  actionModifyDbClusterEndpointRequestSchema,
  type ActionModifyDbClusterEndpointRequest,
} from "../models/action-modify-db-cluster-endpoint-request.js";
import type { Servers } from "../servers.js";

export class DbClusterEndpointApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create DBCluster Endpoint
   *
   * @remarks
   * Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterEndpointApi.CreateDbClusterEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbClusterEndpoint(
    request: DbClusterEndpointApi.CreateDbClusterEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterEndpointApi.CreateDbClusterEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateDbClusterEndpointRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterEndpointApi.CreateDbClusterEndpointError,
      },
      options,
    );
  }

  /**
   * Delete DBCluster Endpoint
   *
   * @remarks
   * Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterEndpointApi.DeleteDbClusterEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbClusterEndpoint(
    request: DbClusterEndpointApi.DeleteDbClusterEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterEndpointApi.DeleteDbClusterEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBClusterEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteDbClusterEndpointRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterEndpointApi.DeleteDbClusterEndpointError,
      },
      options,
    );
  }

  /**
   * Describe DBCluster Endpoints
   *
   * @remarks
   * Returns information about endpoints for an Amazon Neptune DB cluster. This operation can also
   * return information for Amazon RDS clusters and Amazon DocDB clusters.
   *
   * @returns Success
   *
   * @throws {@link DbClusterEndpointApi.DescribeDbClusterEndpointsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterEndpoints(
    request: DbClusterEndpointApi.DescribeDbClusterEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterEndpointApi.DescribeDbClusterEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeDbClusterEndpointsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterEndpointApi.DescribeDbClusterEndpointsError,
      },
      options,
    );
  }

  /**
   * Modify DBCluster Endpoint
   *
   * @remarks
   * Modifies the properties of an endpoint in an Amazon Neptune DB cluster.
   *
   * @returns Success
   *
   * @throws {@link DbClusterEndpointApi.ModifyDbClusterEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbClusterEndpoint(
    request: DbClusterEndpointApi.ModifyDbClusterEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DbClusterEndpointApi.ModifyDbClusterEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBClusterEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyDbClusterEndpointRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: DbClusterEndpointApi.ModifyDbClusterEndpointError,
      },
      options,
    );
  }
}

export namespace DbClusterEndpointApi {
  export type CreateDbClusterEndpointRequest = {
    body2: ActionCreateDbClusterEndpointRequest;
  };

  export class CreateDbClusterEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDbClusterEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDbClusterEndpointRequest = {
    body2: ActionDeleteDbClusterEndpointRequest;
  };

  export class DeleteDbClusterEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDbClusterEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDbClusterEndpointsRequest = {
    body2: ActionDescribeDbClusterEndpointsRequest;
  };

  export class DescribeDbClusterEndpointsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDbClusterEndpointsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDbClusterEndpointRequest = {
    body2: ActionModifyDbClusterEndpointRequest;
  };

  export class ModifyDbClusterEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDbClusterEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
