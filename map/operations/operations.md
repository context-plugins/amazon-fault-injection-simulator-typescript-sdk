<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 1 operation · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listExperimentResolvedTargets

- **Signature**: `listExperimentResolvedTargets(request: Operations.ListExperimentResolvedTargetsRequest, options?: RequestOptions): ApiPromise<ListExperimentResolvedTargetsResponse, Operations.ListExperimentResolvedTargetsError>`
- **Wire**: `GET /experiments/{experimentId}/resolvedTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExperimentResolvedTargetsResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Operations.ListExperimentResolvedTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExperimentResolvedTargetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `experimentId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `targetName` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExperimentResolvedTargetsResponse` | `listExperimentResolvedTargetsResponseSchema` | `src/models/list-experiment-resolved-targets-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

