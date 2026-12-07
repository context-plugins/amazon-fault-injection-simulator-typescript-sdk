import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  getTargetResourceTypeResponseSchema,
  type GetTargetResourceTypeResponse,
} from "../models/get-target-resource-type-response.js";
import {
  listTargetResourceTypesResponseSchema,
  type ListTargetResourceTypesResponse,
} from "../models/list-target-resource-types-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class TargetResourceTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Target Resource Type
   *
   * @remarks
   * Gets information about the specified resource type.
   *
   * @returns Success
   *
   * @throws {@link TargetResourceTypes.GetTargetResourceTypeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTargetResourceType(
    request: TargetResourceTypes.GetTargetResourceTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTargetResourceTypeResponse, TargetResourceTypes.GetTargetResourceTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/targetResourceTypes/{resourceType}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "resourceType", value: request.resourceType, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTargetResourceTypeResponseSchema },
        errorFactory: TargetResourceTypes.GetTargetResourceTypeError,
      },
      options,
    );
  }

  /**
   * List Target Resource Types
   *
   * @remarks
   * Lists the target resource types.
   *
   * @returns Success
   *
   * @throws {@link TargetResourceTypes.ListTargetResourceTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTargetResourceTypes(
    request: TargetResourceTypes.ListTargetResourceTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListTargetResourceTypesResponse, TargetResourceTypes.ListTargetResourceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/targetResourceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTargetResourceTypesResponseSchema },
        errorFactory: TargetResourceTypes.ListTargetResourceTypesError,
      },
      options,
    );
  }
}

export namespace TargetResourceTypes {
  export type GetTargetResourceTypeRequest = {
    /** The resource type. */
    resourceType: string;
  };

  export class GetTargetResourceTypeError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTargetResourceTypeError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTargetResourceTypesRequest = {
    /**
     * The maximum number of results to return with a single call. To retrieve the remaining
     * results, make another call with the returned nextToken value.
     */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListTargetResourceTypesError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetResourceTypesError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
