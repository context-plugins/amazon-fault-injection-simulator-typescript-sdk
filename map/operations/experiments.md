<!-- Generated file — do not edit; regenerated with the SDK. -->

# Experiments — operations

Accessor: `client.experiments` · Source: `src/resources/experiments.ts` · 4 operations · Request and error types: namespace `Experiments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getExperiment

- **Signature**: `getExperiment(request: Experiments.GetExperimentRequest, options?: RequestOptions): ApiPromise<GetExperimentResponse, Experiments.GetExperimentError>`
- **Wire**: `GET /experiments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetExperimentResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Experiments.GetExperimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experiments.GetExperimentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetExperimentResponse` | `getExperimentResponseSchema` | `src/models/get-experiment-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listExperiments

- **Signature**: `listExperiments(request?: Experiments.ListExperimentsRequest, options?: RequestOptions): ApiPromise<ListExperimentsResponse, Experiments.ListExperimentsError>`
- **Wire**: `GET /experiments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExperimentsResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Experiments.ListExperimentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experiments.ListExperimentsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `experimentTemplateId` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExperimentsResponse` | `listExperimentsResponseSchema` | `src/models/list-experiments-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startExperiment

- **Signature**: `startExperiment(request?: Experiments.StartExperimentRequest, options?: RequestOptions): ApiPromise<StartExperimentResponse, Experiments.StartExperimentError>`
- **Wire**: `POST /experiments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartExperimentResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Experiments.StartExperimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experiments.StartExperimentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ExperimentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExperimentsRequest` | `experimentsRequestSchema` | `src/models/experiments-request.ts` |
| `StartExperimentResponse` | `startExperimentResponseSchema` | `src/models/start-experiment-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### stopExperiment

- **Signature**: `stopExperiment(request: Experiments.StopExperimentRequest, options?: RequestOptions): ApiPromise<StopExperimentResponse, Experiments.StopExperimentError>`
- **Wire**: `DELETE /experiments/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopExperimentResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Experiments.StopExperimentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Experiments.StopExperimentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopExperimentResponse` | `stopExperimentResponseSchema` | `src/models/stop-experiment-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

