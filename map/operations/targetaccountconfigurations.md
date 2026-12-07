<!-- Generated file — do not edit; regenerated with the SDK. -->

# Targetaccountconfigurations — operations

Accessor: `client.targetaccountconfigurations` · Source: `src/resources/targetaccountconfigurations.ts` · 7 operations · Request and error types: namespace `Targetaccountconfigurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTargetAccountConfiguration

- **Signature**: `createTargetAccountConfiguration(request: Targetaccountconfigurations.CreateTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<CreateTargetAccountConfigurationResponse, Targetaccountconfigurations.CreateTargetAccountConfigurationError>`
- **Wire**: `POST /experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTargetAccountConfigurationResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.CreateTargetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.CreateTargetAccountConfigurationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentTemplateId` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |
| `body` | `body` | `ExperimentTemplatesTargetAccountConfigurationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExperimentTemplatesTargetAccountConfigurationsRequest` | `experimentTemplatesTargetAccountConfigurationsRequestSchema` | `src/models/experiment-templates-target-account-configurations-request.ts` |
| `CreateTargetAccountConfigurationResponse` | `createTargetAccountConfigurationResponseSchema` | `src/models/create-target-account-configuration-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteTargetAccountConfiguration

- **Signature**: `deleteTargetAccountConfiguration(request: Targetaccountconfigurations.DeleteTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<DeleteTargetAccountConfigurationResponse, Targetaccountconfigurations.DeleteTargetAccountConfigurationError>`
- **Wire**: `DELETE /experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteTargetAccountConfigurationResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.DeleteTargetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.DeleteTargetAccountConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentTemplateId` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteTargetAccountConfigurationResponse` | `deleteTargetAccountConfigurationResponseSchema` | `src/models/delete-target-account-configuration-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getExperimentTargetAccountConfiguration

- **Signature**: `getExperimentTargetAccountConfiguration(request: Targetaccountconfigurations.GetExperimentTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<GetExperimentTargetAccountConfigurationResponse, Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError>`
- **Wire**: `GET /experiments/{experimentId}/targetAccountConfigurations/{accountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetExperimentTargetAccountConfigurationResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.GetExperimentTargetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.GetExperimentTargetAccountConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentId` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetExperimentTargetAccountConfigurationResponse` | `getExperimentTargetAccountConfigurationResponseSchema` | `src/models/get-experiment-target-account-configuration-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getTargetAccountConfiguration

- **Signature**: `getTargetAccountConfiguration(request: Targetaccountconfigurations.GetTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<GetTargetAccountConfigurationResponse, Targetaccountconfigurations.GetTargetAccountConfigurationError>`
- **Wire**: `GET /experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTargetAccountConfigurationResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.GetTargetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.GetTargetAccountConfigurationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentTemplateId` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTargetAccountConfigurationResponse` | `getTargetAccountConfigurationResponseSchema` | `src/models/get-target-account-configuration-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listExperimentTargetAccountConfigurations

- **Signature**: `listExperimentTargetAccountConfigurations(request: Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsRequest, options?: RequestOptions): ApiPromise<ListExperimentTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError>`
- **Wire**: `GET /experiments/{experimentId}/targetAccountConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExperimentTargetAccountConfigurationsResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.ListExperimentTargetAccountConfigurationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExperimentTargetAccountConfigurationsResponse` | `listExperimentTargetAccountConfigurationsResponseSchema` | `src/models/list-experiment-target-account-configurations-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTargetAccountConfigurations

- **Signature**: `listTargetAccountConfigurations(request: Targetaccountconfigurations.ListTargetAccountConfigurationsRequest, options?: RequestOptions): ApiPromise<ListTargetAccountConfigurationsResponse, Targetaccountconfigurations.ListTargetAccountConfigurationsError>`
- **Wire**: `GET /experimentTemplates/{experimentTemplateId}/targetAccountConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTargetAccountConfigurationsResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.ListTargetAccountConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.ListTargetAccountConfigurationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentTemplateId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTargetAccountConfigurationsResponse` | `listTargetAccountConfigurationsResponseSchema` | `src/models/list-target-account-configurations-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateTargetAccountConfiguration

- **Signature**: `updateTargetAccountConfiguration(request: Targetaccountconfigurations.UpdateTargetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateTargetAccountConfigurationResponse, Targetaccountconfigurations.UpdateTargetAccountConfigurationError>`
- **Wire**: `PATCH /experimentTemplates/{experimentTemplateId}/targetAccountConfigurations/{accountId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateTargetAccountConfigurationResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Targetaccountconfigurations.UpdateTargetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targetaccountconfigurations.UpdateTargetAccountConfigurationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentTemplateId` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |
| `body` | `body` | `ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration` | `experimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfigurationSchema` | `src/models/experiment-templates-target-account-configurations-request-update-target-account-configuration.ts` |
| `UpdateTargetAccountConfigurationResponse` | `updateTargetAccountConfigurationResponseSchema` | `src/models/update-target-account-configuration-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

