import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  clientTimeoutExceptionSchema,
  type ClientTimeoutException,
} from "../models/client-timeout-exception.js";
import {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "../models/concurrent-modification-exception.js";
import {
  constraintViolationExceptionSchema,
  type ConstraintViolationException,
} from "../models/constraint-violation-exception.js";
import {
  getIndexRebuildStatusOutputSchema,
  type GetIndexRebuildStatusOutput,
} from "../models/get-index-rebuild-status-output.js";
import { getStorageOutputSchema, type GetStorageOutput } from "../models/get-storage-output.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  listIndexRebuildsOutputSchema,
  type ListIndexRebuildsOutput,
} from "../models/list-index-rebuilds-output.js";
import {
  methodNotAllowedExceptionSchema,
  type MethodNotAllowedException,
} from "../models/method-not-allowed-exception.js";
import {
  neptuneDbAccessDeniedExceptionSchema,
  type NeptuneDbAccessDeniedException,
} from "../models/neptune-db-access-denied-exception.js";
import {
  neptuneDbResourceNotFoundExceptionSchema,
  type NeptuneDbResourceNotFoundException,
} from "../models/neptune-db-resource-not-found-exception.js";
import {
  scopeStartIndexRebuildSchema,
  type ScopeStartIndexRebuild,
} from "../models/scope-start-index-rebuild.js";
import {
  startIndexRebuildOutputSchema,
  type StartIndexRebuildOutput,
} from "../models/start-index-rebuild-output.js";
import {
  storageIndexesRebuildsRequestSchema,
  type StorageIndexesRebuildsRequest,
} from "../models/storage-indexes-rebuilds-request.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import {
  writeBufferSizeStartIndexRebuildSchema,
  type WriteBufferSizeStartIndexRebuild,
} from "../models/write-buffer-size-start-index-rebuild.js";
import type { Servers } from "../servers.js";

export class Storage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Index Rebuild Status
   *
   * @remarks
   * Retrieves the status of an index rebuild operation. When invoking this operation in a Neptune
   * cluster that has IAM authentication enabled, the IAM user or role making the request must have
   * a policy attached that allows the neptune-db:GetIndexRebuildStatus IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Storage.GetIndexRebuildStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIndexRebuildStatus(
    request: Storage.GetIndexRebuildStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIndexRebuildStatusOutput, Storage.GetIndexRebuildStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/storage/indexes/rebuilds/{rebuildId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "rebuildId", value: request.rebuildId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIndexRebuildStatusOutputSchema },
        errorFactory: Storage.GetIndexRebuildStatusError,
      },
      options,
    );
  }

  /**
   * Get Storage Info
   *
   * @remarks
   * Retrieves storage information for the Neptune database instance, including approximate total
   * storage used and per-category size and entry counts. Storage categories include: Quad indexes -
   * the indexes that store graph data, for both RDF (SPARQL) and Property Graph
   * (Gremlin/openCypher) models. Dictionaries - the term dictionaries, including total dictionary
   * storage and the portion used by blob (large value) entries. Undo logs - the undo logs, reported
   * as a total size and the number of entries in the undo log list. Streams - the change-log
   * streams. Schema - the schema. DFE statistics - the DFE engine statistics. System metadata -
   * internal system metadata. When invoking this operation in a Neptune cluster that has IAM
   * authentication enabled, the IAM user or role making the request must have a policy attached
   * that allows the neptune-db:GetStorageInfo IAM action in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Storage.GetStorageInfoError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStorageInfo(options?: RequestOptions): ApiPromise<GetStorageOutput, Storage.GetStorageInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/storage/info"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStorageOutputSchema },
        errorFactory: Storage.GetStorageInfoError,
      },
      options,
    );
  }

  /**
   * List Index Rebuilds
   *
   * @remarks
   * Retrieves a list of all index rebuild operation identifiers. When invoking this operation in a
   * Neptune cluster that has IAM authentication enabled, the IAM user or role making the request
   * must have a policy attached that allows the neptune-db:ListIndexRebuilds IAM action in that
   * cluster.
   *
   * @returns Success
   *
   * @throws {@link Storage.ListIndexRebuildsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIndexRebuilds(
    options?: RequestOptions,
  ): ApiPromise<ListIndexRebuildsOutput, Storage.ListIndexRebuildsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/storage/indexes/rebuilds"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIndexRebuildsOutputSchema },
        errorFactory: Storage.ListIndexRebuildsError,
      },
      options,
    );
  }

  /**
   * Start Index Rebuild
   *
   * @remarks
   * Initiates an index rebuild operation to optimize storage and improve query performance. The
   * rebuild operation reorganizes index to reclaim space and improve efficiency. When invoking this
   * operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making
   * the request must have a policy attached that allows the neptune-db:StartIndexRebuild IAM action
   * in that cluster.
   *
   * @returns Success
   *
   * @throws {@link Storage.StartIndexRebuildError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startIndexRebuild(
    request: Storage.StartIndexRebuildRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartIndexRebuildOutput, Storage.StartIndexRebuildError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonNeptuneOpenCypherApi("/storage/indexes/rebuilds"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "scope",
            value: request.scope,
            schema: s.optional(s.lazy(() => scopeStartIndexRebuildSchema)),
          },
          { name: "concurrency", value: request.concurrency, schema: s.optional(s.int()) },
          {
            name: "writeBufferSize",
            value: request.writeBufferSize,
            schema: s.optional(s.lazy(() => writeBufferSizeStartIndexRebuildSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => storageIndexesRebuildsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startIndexRebuildOutputSchema },
        errorFactory: Storage.StartIndexRebuildError,
      },
      options,
    );
  }
}

export namespace Storage {
  export type GetIndexRebuildStatusRequest = {
    /**
     * The unique identifier of the index rebuild job returned by the StartIndexRebuild operation.
     */
    rebuildId: string;
  };

  export class GetIndexRebuildStatusError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIndexRebuildStatusError> = [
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
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export class GetStorageInfoError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStorageInfoError> = [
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
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export class ListIndexRebuildsError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIndexRebuildsError> = [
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
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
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

  export type StartIndexRebuildRequest = {
    /**
     * Specifies the scope of the rebuild operation. Possible values are: ALL - Rebuild all (quads
     * and dictionaries). This is the default if not specified. QUADS - Rebuild only the quad
     * indexes. DICTIONARIES - Rebuild only the dictionaries.
     */
    scope?: ScopeStartIndexRebuild;
    /**
     * The number of concurrent indexes to rebuild in parallel. If not specified, defaults to 1.
     * Valid values are between 1 and the number of vCPUs available on the writer instance. If the
     * value exceeds the available vCPUs, it is capped at the maximum instead of returning an
     * InvalidParameterException. The effective (capped) value is returned in the response. Higher
     * concurrency can shorten the overall rebuild, but also increases CPU and I/O load during the
     * operation.
     */
    concurrency?: number;
    /**
     * Controls the buffer size used for tracking concurrent write operations during the index
     * rebuild. If your database has high write traffic during the rebuild, a larger buffer prevents
     * the operation from failing due to buffer overflow. Possible values are: LOW - Suitable for
     * databases with light to moderate write activity. This is the default. MEDIUM - Recommended
     * for databases with sustained write traffic or bulk loading. HIGH - Use when rebuilding
     * indexes during heavy write workloads or continuous bulk data ingestion. If your rebuild fails
     * and you are actively writing data to the database, retr
     */
    writeBufferSize?: WriteBufferSizeStartIndexRebuild;
    body?: StorageIndexesRebuildsRequest;
  };

  export class StartIndexRebuildError extends ApiError {
    declare readonly payload:
      | Declared<"neptuneDbAccessDeniedException", NeptuneDbAccessDeniedException>
      | Declared<"clientTimeoutException", ClientTimeoutException>
      | Declared<"concurrentModificationException", ConcurrentModificationException>
      | Declared<"constraintViolationException", ConstraintViolationException>
      | Declared<"methodNotAllowedException", MethodNotAllowedException>
      | Declared<"neptuneDbResourceNotFoundException", NeptuneDbResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartIndexRebuildError> = [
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
        on: 500,
        kind: "concurrentModificationException",
        decode: { kind: "json", schema: concurrentModificationExceptionSchema },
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
        on: 404,
        kind: "neptuneDbResourceNotFoundException",
        decode: { kind: "json", schema: neptuneDbResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
