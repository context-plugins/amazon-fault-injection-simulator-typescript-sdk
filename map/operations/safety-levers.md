<!-- Generated file — do not edit; regenerated with the SDK. -->

# SafetyLevers — operations

Accessor: `client.safetyLevers` · Source: `src/resources/safety-levers.ts` · 2 operations · Request and error types: namespace `SafetyLevers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSafetyLever

- **Signature**: `getSafetyLever(request: SafetyLevers.GetSafetyLeverRequest, options?: RequestOptions): ApiPromise<GetSafetyLeverResponse, SafetyLevers.GetSafetyLeverError>`
- **Wire**: `GET /safetyLevers/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSafetyLeverResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `SafetyLevers.GetSafetyLeverError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SafetyLevers.GetSafetyLeverRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSafetyLeverResponse` | `getSafetyLeverResponseSchema` | `src/models/get-safety-lever-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateSafetyLeverState

- **Signature**: `updateSafetyLeverState(request: SafetyLevers.UpdateSafetyLeverStateRequest, options?: RequestOptions): ApiPromise<UpdateSafetyLeverStateResponse, SafetyLevers.UpdateSafetyLeverStateError>`
- **Wire**: `PATCH /safetyLevers/{id}/state`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSafetyLeverStateResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `SafetyLevers.UpdateSafetyLeverStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SafetyLevers.UpdateSafetyLeverStateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `SafetyLeversStateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SafetyLeversStateRequest` | `safetyLeversStateRequestSchema` | `src/models/safety-levers-state-request.ts` |
| `UpdateSafetyLeverStateResponse` | `updateSafetyLeverStateResponseSchema` | `src/models/update-safety-lever-state-response.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

