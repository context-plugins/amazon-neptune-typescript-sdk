import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  cancelOpenCypherQueryOutputSchema,
  type CancelOpenCypherQueryOutput,
} from "../models/cancel-open-cypher-query-output.js";
import {
  cancelledByMaintenanceExceptionSchema,
  type CancelledByMaintenanceException,
} from "../models/cancelled-by-maintenance-exception.js";
import {
  clientTimeoutExceptionSchema,
  type ClientTimeoutException,
} from "../models/client-timeout-exception.js";
import {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "../models/concurrent-modification-exception.js";
import {
  executeOpenCypherExplainQueryOutputSchema,
  type ExecuteOpenCypherExplainQueryOutput,
} from "../models/execute-open-cypher-explain-query-output.js";
import {
  executeOpenCypherQueryOutputSchema,
  type ExecuteOpenCypherQueryOutput,
} from "../models/execute-open-cypher-query-output.js";
import {
  getOpenCypherQueryStatusOutputSchema,
  type GetOpenCypherQueryStatusOutput,
} from "../models/get-open-cypher-query-status-output.js";
import {
  listOpenCypherQueriesOutputSchema,
  type ListOpenCypherQueriesOutput,
} from "../models/list-open-cypher-queries-output.js";
import {
  neptuneDbAccessDeniedExceptionSchema,
  type NeptuneDbAccessDeniedException,
} from "../models/neptune-db-access-denied-exception.js";
import {
  opencypherExplainRequestSchema,
  type OpencypherExplainRequest,
} from "../models/opencypher-explain-request.js";
import { opencypherRequestSchema, type OpencypherRequest } from "../models/opencypher-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import type { Servers } from "../servers.js";

export class OpenCypher {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Open Cypher Query
   *
   * @remarks
   * Cancels a specified openCypher query. See Neptune openCypher status endpoint for more
   * information. When invoking this operation in a Neptune cluster that has IAM authentication
   * enabled, the IAM user or role making the request must have a policy attached that allows the
   * neptune-db:CancelQuery IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link OpenCypher.CancelOpenCypherQueryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelOpenCypherQuery(
    request: OpenCypher.CancelOpenCypherQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelOpenCypherQueryOutput, OpenCypher.CancelOpenCypherQueryError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/opencypher/status/{queryId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "queryId", value: request.queryId, schema: s.string() }],
        query: [{ name: "silent", value: request.silent, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelOpenCypherQueryOutputSchema },
        errorFactory: OpenCypher.CancelOpenCypherQueryError,
      },
      options,
    );
  }

  /**
   * Execute Open Cypher Explain Query
   *
   * @remarks
   * Executes an openCypher explain request. See The openCypher explain feature for more
   * information. When invoking this operation in a Neptune cluster that has IAM authentication
   * enabled, the IAM user or role making the request must have a policy attached that allows the
   * neptune-db:ReadDataViaQuery IAM action in that cluster. Note that the
   * neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to
   * restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access
   * policy statements).
   *
   * @returns Success
   *
   * @throws {@link OpenCypher.ExecuteOpenCypherExplainQueryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeOpenCypherExplainQuery(
    request: OpenCypher.ExecuteOpenCypherExplainQueryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteOpenCypherExplainQueryOutput, OpenCypher.ExecuteOpenCypherExplainQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/opencypher/explain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opencypherExplainRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: executeOpenCypherExplainQueryOutputSchema },
        errorFactory: OpenCypher.ExecuteOpenCypherExplainQueryError,
      },
      options,
    );
  }

  /**
   * Execute Open Cypher Query
   *
   * @remarks
   * Executes an openCypher query. See Accessing the Neptune Graph with openCypher for more
   * information. Neptune supports building graph applications using openCypher, which is currently
   * one of the most popular query languages among developers working with graph databases.
   * Developers, business analysts, and data scientists like openCypher's declarative, SQL-inspired
   * syntax because it provides a familiar structure in which to querying property graphs. The
   * openCypher language was originally developed by Neo4j, then open-sourced in 2015 and
   * contributed to the openCypher project under an Apache 2 open-source license. Note that when
   * invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user
   * or role making the request must have a policy attached that allows one of the following IAM
   * actions in that cluster, depending on the query: neptune-db:ReadDataViaQuery
   * neptune-db:WriteDataViaQuery neptune-db:DeleteDataViaQuery Note also that the
   * neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to
   * restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access
   * policy statements).
   *
   * @returns Success
   *
   * @throws {@link OpenCypher.ExecuteOpenCypherQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeOpenCypherQuery(
    request: OpenCypher.ExecuteOpenCypherQueryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ExecuteOpenCypherQueryOutput, OpenCypher.ExecuteOpenCypherQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/opencypher"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => opencypherRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: executeOpenCypherQueryOutputSchema },
        errorFactory: OpenCypher.ExecuteOpenCypherQueryError,
      },
      options,
    );
  }

  /**
   * Get Open Cypher Query Status
   *
   * @remarks
   * Retrieves the status of a specified openCypher query. When invoking this operation in a Neptune
   * cluster that has IAM authentication enabled, the IAM user or role making the request must have
   * a policy attached that allows the neptune-db:GetQueryStatus IAM action in that cluster. Note
   * that the neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy
   * document to restrict the use of openCypher queries (see Condition keys available in Neptune IAM
   * data-access policy statements).
   *
   * @returns Success
   *
   * @throws {@link OpenCypher.GetOpenCypherQueryStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOpenCypherQueryStatus(
    request: OpenCypher.GetOpenCypherQueryStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOpenCypherQueryStatusOutput, OpenCypher.GetOpenCypherQueryStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/opencypher/status/{queryId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "queryId", value: request.queryId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOpenCypherQueryStatusOutputSchema },
        errorFactory: OpenCypher.GetOpenCypherQueryStatusError,
      },
      options,
    );
  }

  /**
   * List Open Cypher Queries
   *
   * @remarks
   * Lists active openCypher queries. See Neptune openCypher status endpoint for more information.
   * When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM
   * user or role making the request must have a policy attached that allows the
   * neptune-db:GetQueryStatus IAM action in that cluster. Note that the
   * neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to
   * restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access
   * policy statements).
   *
   * @returns Success
   *
   * @throws {@link OpenCypher.ListOpenCypherQueriesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOpenCypherQueries(
    request: OpenCypher.ListOpenCypherQueriesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOpenCypherQueriesOutput, OpenCypher.ListOpenCypherQueriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/opencypher/status"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "includeWaiting", value: request.includeWaiting, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOpenCypherQueriesOutputSchema },
        errorFactory: OpenCypher.ListOpenCypherQueriesError,
      },
      options,
    );
  }
}

export namespace OpenCypher {
  export type CancelOpenCypherQueryRequest = {
    /** The unique ID of the openCypher query to cancel. */
    queryId: string;
    /** If set to TRUE, causes the cancelation of the openCypher query to happen silently. */
    silent?: boolean;
  };

  export class CancelOpenCypherQueryError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"concurrentModificationException", ConcurrentModificationException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelOpenCypherQueryError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 408,
        kind: "clientTimeoutException",
        decode: { kind: "json", schema: clientTimeoutExceptionSchema },
      },
      {
        on: 500,
        kind: "concurrentModificationException",
        decode: { kind: "json", schema: concurrentModificationExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ExecuteOpenCypherExplainQueryRequest = {
    body?: OpencypherExplainRequest;
  };

  export class ExecuteOpenCypherExplainQueryError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"cancelledByMaintenanceException", CancelledByMaintenanceException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteOpenCypherExplainQueryError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ExecuteOpenCypherQueryRequest = {
    body?: OpencypherRequest;
  };

  export class ExecuteOpenCypherQueryError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"cancelledByMaintenanceException", CancelledByMaintenanceException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteOpenCypherQueryError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetOpenCypherQueryStatusRequest = {
    /** The unique ID of the openCypher query for which to retrieve the query status. */
    queryId: string;
  };

  export class GetOpenCypherQueryStatusError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"concurrentModificationException", ConcurrentModificationException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenCypherQueryStatusError> = [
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
        on: 500,
        kind: "concurrentModificationException",
        decode: { kind: "json", schema: concurrentModificationExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListOpenCypherQueriesRequest = {
    /**
     * When set to TRUE and other parameters are not present, causes status information to be
     * returned for waiting queries as well as for running queries.
     */
    includeWaiting?: boolean;
  };

  export class ListOpenCypherQueriesError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"concurrentModificationException", ConcurrentModificationException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOpenCypherQueriesError> = [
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
        on: 500,
        kind: "concurrentModificationException",
        decode: { kind: "json", schema: concurrentModificationExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
