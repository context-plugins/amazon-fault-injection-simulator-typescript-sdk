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
  createTargetAccountConfigurationResponseSchema,
  type CreateTargetAccountConfigurationResponse,
} from "../models/create-target-account-configuration-response.js";
import {
  deleteTargetAccountConfigurationResponseSchema,
  type DeleteTargetAccountConfigurationResponse,
} from "../models/delete-target-account-configuration-response.js";
import {
  experimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfigurationSchema,
  type ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration,
} from "../models/experiment-templates-target-account-configurations-request-update-target-account-configuration.js";
import {
  experimentTemplatesTargetAccountConfigurationsRequestSchema,
  type ExperimentTemplatesTargetAccountConfigurationsRequest,
} from "../models/experiment-templates-target-account-configurations-request.js";
import {
  getExperimentTargetAccountConfigurationResponseSchema,
  type GetExperimentTargetAccountConfigurationResponse,
} from "../models/get-experiment-target-account-configuration-response.js";
import {
  getTargetAccountConfigurationResponseSchema,
  type GetTargetAccountConfigurationResponse,
} from "../models/get-target-account-configuration-response.js";
import {
  listExperimentTargetAccountConfigurationsResponseSchema,
  type ListExperimentTargetAccountConfigurationsResponse,
} from "../models/list-experiment-target-account-configurations-response.js";
import {
  listTargetAccountConfigurationsResponseSchema,
  type ListTargetAccountConfigurationsResponse,
} from "../models/list-target-account-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  updateTargetAccountConfigurationResponseSchema,
  type UpdateTargetAccountConfigurationResponse,
} from "../models/update-target-account-configuration-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Targetaccountconfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Target Account Configuration
   *
   * @remarks
   * Creates a target account configuration for the experiment template. A target account
   * configuration is required when accountTargeting of experimentOptions is set to multi-account.
   * For more information, see experiment options in the Fault Injection Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.CreateTargetAccountConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTargetAccountConfiguration(
    request: Targetaccountconfigurations.CreateTargetAccountConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateTargetAccountConfigurationResponse,
    Targetaccountconfigurations.CreateTargetAccountConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentTemplateId", value: request.experimentTemplateId, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => experimentTemplatesTargetAccountConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTargetAccountConfigurationResponseSchema },
        errorFactory: Targetaccountconfigurations.CreateTargetAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Target Account Configuration
   *
   * @remarks
   * Deletes the specified target account configuration of the experiment template.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.DeleteTargetAccountConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTargetAccountConfiguration(
    request: Targetaccountconfigurations.DeleteTargetAccountConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DeleteTargetAccountConfigurationResponse,
    Targetaccountconfigurations.DeleteTargetAccountConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentTemplateId", value: request.experimentTemplateId, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteTargetAccountConfigurationResponseSchema },
        errorFactory: Targetaccountconfigurations.DeleteTargetAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Experiment Target Account Configuration
   *
   * @remarks
   * Gets information about the specified target account configuration of the experiment.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getExperimentTargetAccountConfiguration(
    request: Targetaccountconfigurations.GetExperimentTargetAccountConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetExperimentTargetAccountConfigurationResponse,
    Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/experiments/{experimentId}/targetAccountConfigurations/{accountId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentId", value: request.experimentId, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getExperimentTargetAccountConfigurationResponseSchema },
        errorFactory: Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Target Account Configuration
   *
   * @remarks
   * Gets information about the specified target account configuration of the experiment template.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.GetTargetAccountConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTargetAccountConfiguration(
    request: Targetaccountconfigurations.GetTargetAccountConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetTargetAccountConfigurationResponse,
    Targetaccountconfigurations.GetTargetAccountConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentTemplateId", value: request.experimentTemplateId, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTargetAccountConfigurationResponseSchema },
        errorFactory: Targetaccountconfigurations.GetTargetAccountConfigurationError,
      },
      options,
    );
  }

  /**
   * List Experiment Target Account Configurations
   *
   * @remarks
   * Lists the target account configurations of the specified experiment.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExperimentTargetAccountConfigurations(
    request: Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListExperimentTargetAccountConfigurationsResponse,
    Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experiments/{experimentId}/targetAccountConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "experimentId", value: request.experimentId, schema: s.string() }],
        query: [{ name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExperimentTargetAccountConfigurationsResponseSchema },
        errorFactory: Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Target Account Configurations
   *
   * @remarks
   * Lists the target account configurations of the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.ListTargetAccountConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTargetAccountConfigurations(
    request: Targetaccountconfigurations.ListTargetAccountConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListTargetAccountConfigurationsResponse,
    Targetaccountconfigurations.ListTargetAccountConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/experimentTemplates/{experimentTemplateId}/targetAccountConfigurations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentTemplateId", value: request.experimentTemplateId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTargetAccountConfigurationsResponseSchema },
        errorFactory: Targetaccountconfigurations.ListTargetAccountConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Target Account Configuration
   *
   * @remarks
   * Updates the target account configuration for the specified experiment template.
   *
   * @returns Success
   *
   * @throws {@link Targetaccountconfigurations.UpdateTargetAccountConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateTargetAccountConfiguration(
    request: Targetaccountconfigurations.UpdateTargetAccountConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateTargetAccountConfigurationResponse,
    Targetaccountconfigurations.UpdateTargetAccountConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "experimentTemplateId", value: request.experimentTemplateId, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() =>
              experimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfigurationSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateTargetAccountConfigurationResponseSchema },
        errorFactory: Targetaccountconfigurations.UpdateTargetAccountConfigurationError,
      },
      options,
    );
  }
}

export namespace Targetaccountconfigurations {
  export type CreateTargetAccountConfigurationRequest = {
    /** The experiment template ID. */
    experimentTemplateId: string;
    /** The Amazon Web Services account ID of the target account. */
    accountId: string;
    body?: ExperimentTemplatesTargetAccountConfigurationsRequest;
  };

  export class CreateTargetAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTargetAccountConfigurationError> = [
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

  export type DeleteTargetAccountConfigurationRequest = {
    /** The ID of the experiment template. */
    experimentTemplateId: string;
    /** The Amazon Web Services account ID of the target account. */
    accountId: string;
  };

  export class DeleteTargetAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTargetAccountConfigurationError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetExperimentTargetAccountConfigurationRequest = {
    /** The ID of the experiment. */
    experimentId: string;
    /** The Amazon Web Services account ID of the target account. */
    accountId: string;
  };

  export class GetExperimentTargetAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExperimentTargetAccountConfigurationError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetTargetAccountConfigurationRequest = {
    /** The ID of the experiment template. */
    experimentTemplateId: string;
    /** The Amazon Web Services account ID of the target account. */
    accountId: string;
  };

  export class GetTargetAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTargetAccountConfigurationError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListExperimentTargetAccountConfigurationsRequest = {
    /** The ID of the experiment. */
    experimentId: string;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListExperimentTargetAccountConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExperimentTargetAccountConfigurationsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListTargetAccountConfigurationsRequest = {
    /** The ID of the experiment template. */
    experimentTemplateId: string;
    /**
     * The maximum number of results to return with a single call. To retrieve the remaining
     * results, make another call with the returned nextToken value.
     */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
  };

  export class ListTargetAccountConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTargetAccountConfigurationsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateTargetAccountConfigurationRequest = {
    /** The ID of the experiment template. */
    experimentTemplateId: string;
    /** The Amazon Web Services account ID of the target account. */
    accountId: string;
    body?: ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration;
  };

  export class UpdateTargetAccountConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTargetAccountConfigurationError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
