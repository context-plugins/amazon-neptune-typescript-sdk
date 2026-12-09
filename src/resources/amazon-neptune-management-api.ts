import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddTagsToResourceRequestSchema,
  type ActionAddTagsToResourceRequest,
} from "../models/action-add-tags-to-resource-request.js";
import {
  actionListTagsForResourceRequestSchema,
  type ActionListTagsForResourceRequest,
} from "../models/action-list-tags-for-resource-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listTagsForResourceOutputSchema,
  type ListTagsForResourceOutput,
} from "../models/list-tags-for-resource-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AmazonNeptuneManagementApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags To Resource
   *
   * @remarks
   * Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost
   * allocation reporting to track cost associated with Amazon Neptune resources, or used in a
   * Condition statement in an IAM policy for Amazon Neptune.
   *
   * @returns Success
   *
   * @throws {@link AmazonNeptuneManagementApi.AddTagsToResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addTagsToResource(
    request: AmazonNeptuneManagementApi.AddTagsToResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonNeptuneManagementApi.AddTagsToResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddTagsToResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAddTagsToResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonNeptuneManagementApi.AddTagsToResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags on an Amazon Neptune resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonNeptuneManagementApi.ListTagsForResourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: AmazonNeptuneManagementApi.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonNeptuneManagementApi.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListTagsForResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonNeptuneManagementApi.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists tags associated with a specified resource.
   *
   * @returns Success
   *
   * @throws {@link AmazonNeptuneManagementApi.ListTagsForResource2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNeptuneError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource2(
    request: AmazonNeptuneManagementApi.ListTagsForResource2Request,
    options?: RequestOptions,
  ): ApiPromise<ListTagsForResourceOutput, AmazonNeptuneManagementApi.ListTagsForResource2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/tags/{resourceArn}"),
        auth: this.#auth.sigv4NeptuneGraph,
        pathParams: [{ name: "resourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTagsForResourceOutputSchema },
        errorFactory: AmazonNeptuneManagementApi.ListTagsForResource2Error,
      },
      options,
    );
  }
}

export namespace AmazonNeptuneManagementApi {
  export type AddTagsToResourceRequest = {
    body2: ActionAddTagsToResourceRequest;
  };

  export class AddTagsToResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsToResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    body2: ActionListTagsForResourceRequest;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource2Request = {
    /** The ARN of the resource. */
    resourceArn: string;
  };

  export class ListTagsForResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource2Error> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
