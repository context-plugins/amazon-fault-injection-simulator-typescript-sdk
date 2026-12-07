<!-- Generated file — do not edit; regenerated with the SDK. -->

# TargetResourceTypes — operations

Accessor: `client.targetResourceTypes` · Source: `src/resources/target-resource-types.ts` · 2 operations · Request and error types: namespace `TargetResourceTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTargetResourceType

- **Signature**: `getTargetResourceType(request: TargetResourceTypes.GetTargetResourceTypeRequest, options?: RequestOptions): ApiPromise<GetTargetResourceTypeResponse, TargetResourceTypes.GetTargetResourceTypeError>`
- **Wire**: `GET /targetResourceTypes/{resourceType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetTargetResourceTypeResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `TargetResourceTypes.GetTargetResourceTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetResourceTypes.GetTargetResourceTypeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceType` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTargetResourceTypeResponse` | `getTargetResourceTypeResponseSchema` | `src/models/get-target-resource-type-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listTargetResourceTypes

- **Signature**: `listTargetResourceTypes(request?: TargetResourceTypes.ListTargetResourceTypesRequest, options?: RequestOptions): ApiPromise<ListTargetResourceTypesResponse, TargetResourceTypes.ListTargetResourceTypesError>`
- **Wire**: `GET /targetResourceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTargetResourceTypesResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `TargetResourceTypes.ListTargetResourceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetResourceTypes.ListTargetResourceTypesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTargetResourceTypesResponse` | `listTargetResourceTypesResponseSchema` | `src/models/list-target-resource-types-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

