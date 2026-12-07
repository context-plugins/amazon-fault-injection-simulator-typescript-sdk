import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  listExperimentResolvedTargetsResponseSchema,
  type ListExperimentResolvedTargetsResponse,
} from "../models/list-experiment-resolved-targets-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Experiment Resolved Targets
   *
   * @remarks
   * Lists the resolved targets information of the specified experiment.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExperimentResolvedTargetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonFaultInjectionSimulatorError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExperimentResolvedTargets(
    request: Operations.ListExperimentResolvedTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListExperimentResolvedTargetsResponse, Operations.ListExperimentResolvedTargetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/experiments/{experimentId}/resolvedTargets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "experimentId", value: request.experimentId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "targetName", value: request.targetName, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listExperimentResolvedTargetsResponseSchema },
        errorFactory: Operations.ListExperimentResolvedTargetsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ListExperimentResolvedTargetsRequest = {
    /** The ID of the experiment. */
    experimentId: string;
    /**
     * The maximum number of results to return with a single call. To retrieve the remaining
     * results, make another call with the returned nextToken value.
     */
    maxResults?: number;
    /** The token for the next page of results. */
    nextToken?: string;
    /** The name of the target. */
    targetName?: string;
  };

  export class ListExperimentResolvedTargetsError extends ApiError {
    declare readonly payload:
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExperimentResolvedTargetsError> = [
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
