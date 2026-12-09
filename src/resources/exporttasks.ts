import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  cancelExportTaskOutputSchema,
  type CancelExportTaskOutput,
} from "../models/cancel-export-task-output.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { exporttasksRequestSchema, type ExporttasksRequest } from "../models/exporttasks-request.js";
import { getExportTaskOutputSchema, type GetExportTaskOutput } from "../models/get-export-task-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listExportTasksOutputSchema,
  type ListExportTasksOutput,
} from "../models/list-export-tasks-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startExportTaskOutputSchema,
  type StartExportTaskOutput,
} from "../models/start-export-task-output.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  validationExceptionAmazonNeptuneExporttasksApiSchema,
  type ValidationExceptionAmazonNeptuneExporttasksApi,
} from "../models/validation-exception-amazon-neptune-exporttasks-api.js";
import type { Servers } from "../servers.js";

export class Exporttasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Export Task
   *
   * @remarks
   * Cancel the specified export task.
   *
   * @returns Success
   *
   * @throws {@link Exporttasks.CancelExportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelExportTask(
    request: Exporttasks.CancelExportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<CancelExportTaskOutput, Exporttasks.CancelExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/exporttasks/{taskIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskIdentifier", value: request.taskIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: cancelExportTaskOutputSchema },
        errorFactory: Exporttasks.CancelExportTaskError,
      },
      options,
    );
  }

  /**
   * Get Export Task
   *
   * @remarks
   * Retrieves a specified export task.
   *
   * @returns Success
   *
   * @throws {@link Exporttasks.GetExportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getExportTask(
    request: Exporttasks.GetExportTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<GetExportTaskOutput, Exporttasks.GetExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/exporttasks/{taskIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "taskIdentifier", value: request.taskIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getExportTaskOutputSchema },
        errorFactory: Exporttasks.GetExportTaskError,
      },
      options,
    );
  }

  /**
   * List Export Tasks
   *
   * @remarks
   * Retrieves a list of export tasks.
   *
   * @returns Success
   *
   * @throws {@link Exporttasks.ListExportTasksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listExportTasks(
    request: Exporttasks.ListExportTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListExportTasksOutput, Exporttasks.ListExportTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/exporttasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "graphIdentifier", value: request.graphIdentifier, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExportTasksOutputSchema },
        errorFactory: Exporttasks.ListExportTasksError,
      },
      options,
    );
  }

  /**
   * Start Export Task
   *
   * @remarks
   * Export data from an existing Neptune Analytics graph to Amazon S3. The graph state should be
   * AVAILABLE.
   *
   * @returns Success
   *
   * @throws {@link Exporttasks.StartExportTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startExportTask(
    request: Exporttasks.StartExportTaskRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartExportTaskOutput, Exporttasks.StartExportTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/exporttasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => exporttasksRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startExportTaskOutputSchema },
        errorFactory: Exporttasks.StartExportTaskError,
      },
      options,
    );
  }
}

export namespace Exporttasks {
  export type CancelExportTaskRequest = {
    /** The unique identifier of the export task. */
    taskIdentifier: string;
  };

  export class CancelExportTaskError extends ApiError {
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

    static readonly errors: ErrorDecoders<CancelExportTaskError> = [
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

  export type GetExportTaskRequest = {
    /** The unique identifier of the export task. */
    taskIdentifier: string;
  };

  export class GetExportTaskError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExportTaskError> = [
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

  export type ListExportTasksRequest = {
    /** The unique identifier of the Neptune Analytics graph. */
    graphIdentifier?: string;
    /** Pagination token used to paginate input. */
    nextToken?: string;
    /** The maximum number of export tasks to return. */
    maxResults?: number;
  };

  export class ListExportTasksError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<
          "validationExceptionAmazonNeptuneExporttasksApi",
          ValidationExceptionAmazonNeptuneExporttasksApi
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExportTasksError> = [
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

  export type StartExportTaskRequest = {
    body?: ExporttasksRequest;
  };

  export class StartExportTaskError extends ApiError {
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

    static readonly errors: ErrorDecoders<StartExportTaskError> = [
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
}
