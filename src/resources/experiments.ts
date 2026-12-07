import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { experimentsRequestSchema, type ExperimentsRequest } from "../models/experiments-request.js";
import {
  getExperimentResponseSchema,
  type GetExperimentResponse,
} from "../models/get-experiment-response.js";
import {
  listExperimentsResponseSchema,
  type ListExperimentsResponse,
} from "../models/list-experiments-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startExperimentResponseSchema,
  type StartExperimentResponse,
} from "../models/start-experiment-response.js";
import {
  stopExperimentResponseSchema,
  type StopExperimentResponse,
} from "../models/stop-experiment-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Experiments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Experiment
   *
   * @remarks
   * Gets information about the specified experiment.
   *
   * @returns Success
   *
   * @throws {@link Experiments.GetExperimentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getExperiment(
    request: Experiments.GetExperimentRequest,
    options?: RequestOptions,
  ): ApiPromise<GetExperimentResponse, Experiments.GetExperimentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experiments/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getExperimentResponseSchema },
        errorFactory: Experiments.GetExperimentError,
      },
      options,
    );
  }

  /**
   * List Experiments
   *
   * @remarks
   * Lists your experiments.
   *
   * @returns Success
   *
   * @throws {@link Experiments.ListExperimentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExperiments(
    request: Experiments.ListExperimentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListExperimentsResponse, Experiments.ListExperimentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experiments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "experimentTemplateId",
            value: request.experimentTemplateId,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExperimentsResponseSchema },
        errorFactory: Experiments.ListExperimentsError,
      },
      options,
    );
  }

  /**
   * Start Experiment
   *
   * @remarks
   * Starts running an experiment from the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link Experiments.StartExperimentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startExperiment(
    request: Experiments.StartExperimentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartExperimentResponse, Experiments.StartExperimentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/experiments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => experimentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startExperimentResponseSchema },
        errorFactory: Experiments.StartExperimentError,
      },
      options,
    );
  }

  /**
   * Stop Experiment
   *
   * @remarks
   * Stops the specified experiment.
   *
   * @returns Success
   *
   * @throws {@link Experiments.StopExperimentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  stopExperiment(
    request: Experiments.StopExperimentRequest,
    options?: RequestOptions,
  ): ApiPromise<StopExperimentResponse, Experiments.StopExperimentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/experiments/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopExperimentResponseSchema },
        errorFactory: Experiments.StopExperimentError,
      },
      options,
    );
  }
}

export namespace Experiments {
  export type GetExperimentRequest = {
    /** The ID of the experiment. */
    id: string;
  };

  export class GetExperimentError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExperimentError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListExperimentsRequest = {
    /**
     * The maximum number of results to return with a single call. To retrieve the remaining
     * results, make another call with the returned nextToken value.
     */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
    /** The ID of the experiment template. */
    experimentTemplateId?: string;
  };

  export class ListExperimentsError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListExperimentsError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StartExperimentRequest = {
    body?: ExperimentsRequest;
  };

  export class StartExperimentError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartExperimentError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type StopExperimentRequest = {
    /** The ID of the experiment. */
    id: string;
  };

  export class StopExperimentError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopExperimentError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
