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
  getSafetyLeverResponseSchema,
  type GetSafetyLeverResponse,
} from "../models/get-safety-lever-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  safetyLeversStateRequestSchema,
  type SafetyLeversStateRequest,
} from "../models/safety-levers-state-request.js";
import {
  updateSafetyLeverStateResponseSchema,
  type UpdateSafetyLeverStateResponse,
} from "../models/update-safety-lever-state-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class SafetyLevers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Safety Lever
   *
   * @remarks
   * Gets information about the specified safety lever.
   *
   * @returns Success
   *
   * @throws {@link SafetyLevers.GetSafetyLeverError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSafetyLever(
    request: SafetyLevers.GetSafetyLeverRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSafetyLeverResponse, SafetyLevers.GetSafetyLeverError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/safetyLevers/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSafetyLeverResponseSchema },
        errorFactory: SafetyLevers.GetSafetyLeverError,
      },
      options,
    );
  }

  /**
   * Update Safety Lever State
   *
   * @remarks
   * Updates the specified safety lever state.
   *
   * @returns Success
   *
   * @throws {@link SafetyLevers.UpdateSafetyLeverStateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateSafetyLeverState(
    request: SafetyLevers.UpdateSafetyLeverStateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSafetyLeverStateResponse, SafetyLevers.UpdateSafetyLeverStateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/safetyLevers/{id}/state"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => safetyLeversStateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSafetyLeverStateResponseSchema },
        errorFactory: SafetyLevers.UpdateSafetyLeverStateError,
      },
      options,
    );
  }
}

export namespace SafetyLevers {
  export type GetSafetyLeverRequest = {
    /** The ID of the safety lever. */
    id: string;
  };

  export class GetSafetyLeverError extends ApiError {
    declare readonly payload: Declared<"resourceNotFoundException", ResourceNotFoundException> | Undeclared;

    static readonly errors: ErrorDecoders<GetSafetyLeverError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type UpdateSafetyLeverStateRequest = {
    /** The ID of the safety lever. */
    id: string;
    body?: SafetyLeversStateRequest;
  };

  export class UpdateSafetyLeverStateError extends ApiError {
    declare readonly payload:
      | Declared<"conflictException", ConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSafetyLeverStateError> = [
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
