<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExperimentTemplates — operations

Accessor: `client.experimentTemplates` · Source: `src/resources/experiment-templates.ts` · 5 operations · Request and error types: namespace `ExperimentTemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createExperimentTemplate

- **Signature**: `createExperimentTemplate(request?: ExperimentTemplates.CreateExperimentTemplateRequest, options?: RequestOptions): ApiPromise<CreateExperimentTemplateResponse, ExperimentTemplates.CreateExperimentTemplateError>`
- **Wire**: `POST /experimentTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateExperimentTemplateResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `ExperimentTemplates.CreateExperimentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExperimentTemplates.CreateExperimentTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ExperimentTemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExperimentTemplatesRequest` | `experimentTemplatesRequestSchema` | `src/models/experiment-templates-request.ts` |
| `CreateExperimentTemplateResponse` | `createExperimentTemplateResponseSchema` | `src/models/create-experiment-template-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteExperimentTemplate

- **Signature**: `deleteExperimentTemplate(request: ExperimentTemplates.DeleteExperimentTemplateRequest, options?: RequestOptions): ApiPromise<DeleteExperimentTemplateResponse, ExperimentTemplates.DeleteExperimentTemplateError>`
- **Wire**: `DELETE /experimentTemplates/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteExperimentTemplateResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `ExperimentTemplates.DeleteExperimentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExperimentTemplates.DeleteExperimentTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteExperimentTemplateResponse` | `deleteExperimentTemplateResponseSchema` | `src/models/delete-experiment-template-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getExperimentTemplate

- **Signature**: `getExperimentTemplate(request: ExperimentTemplates.GetExperimentTemplateRequest, options?: RequestOptions): ApiPromise<GetExperimentTemplateResponse, ExperimentTemplates.GetExperimentTemplateError>`
- **Wire**: `GET /experimentTemplates/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetExperimentTemplateResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `ExperimentTemplates.GetExperimentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExperimentTemplates.GetExperimentTemplateRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetExperimentTemplateResponse` | `getExperimentTemplateResponseSchema` | `src/models/get-experiment-template-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listExperimentTemplates

- **Signature**: `listExperimentTemplates(request?: ExperimentTemplates.ListExperimentTemplatesRequest, options?: RequestOptions): ApiPromise<ListExperimentTemplatesResponse, ExperimentTemplates.ListExperimentTemplatesError>`
- **Wire**: `GET /experimentTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExperimentTemplatesResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `ExperimentTemplates.ListExperimentTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExperimentTemplates.ListExperimentTemplatesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExperimentTemplatesResponse` | `listExperimentTemplatesResponseSchema` | `src/models/list-experiment-templates-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateExperimentTemplate

- **Signature**: `updateExperimentTemplate(request: ExperimentTemplates.UpdateExperimentTemplateRequest, options?: RequestOptions): ApiPromise<UpdateExperimentTemplateResponse, ExperimentTemplates.UpdateExperimentTemplateError>`
- **Wire**: `PATCH /experimentTemplates/{id}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateExperimentTemplateResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `ExperimentTemplates.UpdateExperimentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExperimentTemplates.UpdateExperimentTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `ExperimentTemplatesRequestUpdateExperimentTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExperimentTemplatesRequestUpdateExperimentTemplate` | `experimentTemplatesRequestUpdateExperimentTemplateSchema` | `src/models/experiment-templates-request-update-experiment-template.ts` |
| `UpdateExperimentTemplateResponse` | `updateExperimentTemplateResponseSchema` | `src/models/update-experiment-template-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

