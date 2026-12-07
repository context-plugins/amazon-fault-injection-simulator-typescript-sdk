import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createExperimentTemplateResponseSchema,
  type CreateExperimentTemplateResponse,
} from "../models/create-experiment-template-response.js";
import {
  deleteExperimentTemplateResponseSchema,
  type DeleteExperimentTemplateResponse,
} from "../models/delete-experiment-template-response.js";
import {
  experimentTemplatesRequestUpdateExperimentTemplateSchema,
  type ExperimentTemplatesRequestUpdateExperimentTemplate,
} from "../models/experiment-templates-request-update-experiment-template.js";
import {
  experimentTemplatesRequestSchema,
  type ExperimentTemplatesRequest,
} from "../models/experiment-templates-request.js";
import {
  getExperimentTemplateResponseSchema,
  type GetExperimentTemplateResponse,
} from "../models/get-experiment-template-response.js";
import {
  listExperimentTemplatesResponseSchema,
  type ListExperimentTemplatesResponse,
} from "../models/list-experiment-templates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateExperimentTemplateResponseSchema,
  type UpdateExperimentTemplateResponse,
} from "../models/update-experiment-template-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ExperimentTemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Experiment Template
   *
   * @remarks
   * Creates an experiment template. An experiment template includes the following components:
   * Targets: A target can be a specific resource in your Amazon Web Services environment, or one or
   * more resources that match criteria that you specify, for example, resources that have specific
   * tags. Actions: The actions to carry out on the target. You can specify multiple actions, the
   * duration of each action, and when to start each action during an experiment. Stop conditions:
   * If a stop condition is triggered while an experiment is running, the experiment is
   * automatically stopped. You can define a stop condition as a CloudWatch alarm. For more
   * information, see experiment templates in the Fault Injection Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link ExperimentTemplates.CreateExperimentTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createExperimentTemplate(
    request: ExperimentTemplates.CreateExperimentTemplateRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateExperimentTemplateResponse, ExperimentTemplates.CreateExperimentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/experimentTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => experimentTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createExperimentTemplateResponseSchema },
        errorFactory: ExperimentTemplates.CreateExperimentTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Experiment Template
   *
   * @remarks
   * Deletes the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link ExperimentTemplates.DeleteExperimentTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteExperimentTemplate(
    request: ExperimentTemplates.DeleteExperimentTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteExperimentTemplateResponse, ExperimentTemplates.DeleteExperimentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/experimentTemplates/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteExperimentTemplateResponseSchema },
        errorFactory: ExperimentTemplates.DeleteExperimentTemplateError,
      },
      options,
    );
  }

  /**
   * Get Experiment Template
   *
   * @remarks
   * Gets information about the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link ExperimentTemplates.GetExperimentTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getExperimentTemplate(
    request: ExperimentTemplates.GetExperimentTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetExperimentTemplateResponse, ExperimentTemplates.GetExperimentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experimentTemplates/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getExperimentTemplateResponseSchema },
        errorFactory: ExperimentTemplates.GetExperimentTemplateError,
      },
      options,
    );
  }

  /**
   * List Experiment Templates
   *
   * @remarks
   * Lists your experiment templates.
   *
   * @returns Success
   *
   * @throws {@link ExperimentTemplates.ListExperimentTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExperimentTemplates(
    request: ExperimentTemplates.ListExperimentTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListExperimentTemplatesResponse, ExperimentTemplates.ListExperimentTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experimentTemplates"),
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
        success: { kind: "json", schema: listExperimentTemplatesResponseSchema },
        errorFactory: ExperimentTemplates.ListExperimentTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Experiment Template
   *
   * @remarks
   * Updates the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link ExperimentTemplates.UpdateExperimentTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateExperimentTemplate(
    request: ExperimentTemplates.UpdateExperimentTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateExperimentTemplateResponse, ExperimentTemplates.UpdateExperimentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/experimentTemplates/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => experimentTemplatesRequestUpdateExperimentTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateExperimentTemplateResponseSchema },
        errorFactory: ExperimentTemplates.UpdateExperimentTemplateError,
      },
      options,
    );
  }
}

export namespace ExperimentTemplates {
  export type CreateExperimentTemplateRequest = {
    body?: ExperimentTemplatesRequest;
  };

  export class CreateExperimentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateExperimentTemplateError> = [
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

  export type DeleteExperimentTemplateRequest = {
    /** The ID of the experiment template. */
    id: string;
  };

  export class DeleteExperimentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteExperimentTemplateError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetExperimentTemplateRequest = {
    /** The ID of the experiment template. */
    id: string;
  };

  export class GetExperimentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExperimentTemplateError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListExperimentTemplatesRequest = {
    /**
     * The maximum number of results to return with a single call. To retrieve the remaining
     * results, make another call with the returned nextToken value.
     */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListExperimentTemplatesError extends ApiError {
    declare readonly payload: Declared<"validationException", ValidationException> | Undeclared;

    static readonly errors: ErrorDecoders<ListExperimentTemplatesError> = [
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateExperimentTemplateRequest = {
    /** The ID of the experiment template. */
    id: string;
    body?: ExperimentTemplatesRequestUpdateExperimentTemplate;
  };

  export class UpdateExperimentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateExperimentTemplateError> = [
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
}
