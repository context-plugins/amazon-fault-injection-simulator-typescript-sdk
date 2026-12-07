<!-- Generated file — do not edit; regenerated with the SDK. -->

# Actions — operations

Accessor: `client.actions` · Source: `src/resources/actions.ts` · 2 operations · Request and error types: namespace `Actions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-fault-injection-simulator`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAction

- **Signature**: `getAction(request: Actions.GetActionRequest, options?: RequestOptions): ApiPromise<GetActionResponse, Actions.GetActionError>`
- **Wire**: `GET /actions/{id}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetActionResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Actions.GetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actions.GetActionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetActionResponse` | `getActionResponseSchema` | `src/models/get-action-response.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listActions

- **Signature**: `listActions(request?: Actions.ListActionsRequest, options?: RequestOptions): ApiPromise<ListActionsResponse, Actions.ListActionsError>`
- **Wire**: `GET /actions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListActionsResponse`
- **Error**: `AmazonFaultInjectionSimulatorError` with `kind: "api"`, an instance of `Actions.ListActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Actions.ListActionsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListActionsResponse` | `listActionsResponseSchema` | `src/models/list-actions-response.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

