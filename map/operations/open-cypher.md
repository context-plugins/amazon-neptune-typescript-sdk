<!-- Generated file — do not edit; regenerated with the SDK. -->

# OpenCypher — operations

Accessor: `client.openCypher` · Source: `src/resources/open-cypher.ts` · 5 operations · Request and error types: namespace `OpenCypher`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelOpenCypherQuery

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelOpenCypherQuery(request: OpenCypher.CancelOpenCypherQueryRequest, options?: RequestOptions): ApiPromise<CancelOpenCypherQueryOutput, OpenCypher.CancelOpenCypherQueryError>`
- **Wire**: `DELETE /opencypher/status/{queryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelOpenCypherQueryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `OpenCypher.CancelOpenCypherQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"concurrentModificationException"` [500] `ConcurrentModificationException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenCypher.CancelOpenCypherQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `queryId` | `path` | `string` | yes |
| `silent` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelOpenCypherQueryOutput` | `cancelOpenCypherQueryOutputSchema` | `src/models/cancel-open-cypher-query-output.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConcurrentModificationException` | `concurrentModificationExceptionSchema` | `src/models/concurrent-modification-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### executeOpenCypherExplainQuery

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeOpenCypherExplainQuery(request?: OpenCypher.ExecuteOpenCypherExplainQueryRequest, options?: RequestOptions): ApiPromise<ExecuteOpenCypherExplainQueryOutput, OpenCypher.ExecuteOpenCypherExplainQueryError>`
- **Wire**: `POST /opencypher/explain`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteOpenCypherExplainQueryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `OpenCypher.ExecuteOpenCypherExplainQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"cancelledByMaintenanceException"` [500] `CancelledByMaintenanceException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenCypher.ExecuteOpenCypherExplainQueryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpencypherExplainRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpencypherExplainRequest` | `opencypherExplainRequestSchema` | `src/models/opencypher-explain-request.ts` |
| `ExecuteOpenCypherExplainQueryOutput` | `executeOpenCypherExplainQueryOutputSchema` | `src/models/execute-open-cypher-explain-query-output.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `CancelledByMaintenanceException` | `cancelledByMaintenanceExceptionSchema` | `src/models/cancelled-by-maintenance-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### executeOpenCypherQuery

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeOpenCypherQuery(request?: OpenCypher.ExecuteOpenCypherQueryRequest, options?: RequestOptions): ApiPromise<ExecuteOpenCypherQueryOutput, OpenCypher.ExecuteOpenCypherQueryError>`
- **Wire**: `POST /opencypher`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteOpenCypherQueryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `OpenCypher.ExecuteOpenCypherQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"cancelledByMaintenanceException"` [500] `CancelledByMaintenanceException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenCypher.ExecuteOpenCypherQueryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OpencypherRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OpencypherRequest` | `opencypherRequestSchema` | `src/models/opencypher-request.ts` |
| `ExecuteOpenCypherQueryOutput` | `executeOpenCypherQueryOutputSchema` | `src/models/execute-open-cypher-query-output.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `CancelledByMaintenanceException` | `cancelledByMaintenanceExceptionSchema` | `src/models/cancelled-by-maintenance-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getOpenCypherQueryStatus

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getOpenCypherQueryStatus(request: OpenCypher.GetOpenCypherQueryStatusRequest, options?: RequestOptions): ApiPromise<GetOpenCypherQueryStatusOutput, OpenCypher.GetOpenCypherQueryStatusError>`
- **Wire**: `GET /opencypher/status/{queryId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOpenCypherQueryStatusOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `OpenCypher.GetOpenCypherQueryStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"concurrentModificationException"` [500] `ConcurrentModificationException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenCypher.GetOpenCypherQueryStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `queryId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOpenCypherQueryStatusOutput` | `getOpenCypherQueryStatusOutputSchema` | `src/models/get-open-cypher-query-status-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConcurrentModificationException` | `concurrentModificationExceptionSchema` | `src/models/concurrent-modification-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listOpenCypherQueries

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listOpenCypherQueries(request?: OpenCypher.ListOpenCypherQueriesRequest, options?: RequestOptions): ApiPromise<ListOpenCypherQueriesOutput, OpenCypher.ListOpenCypherQueriesError>`
- **Wire**: `GET /opencypher/status`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOpenCypherQueriesOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `OpenCypher.ListOpenCypherQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"concurrentModificationException"` [500] `ConcurrentModificationException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OpenCypher.ListOpenCypherQueriesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includeWaiting` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOpenCypherQueriesOutput` | `listOpenCypherQueriesOutputSchema` | `src/models/list-open-cypher-queries-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConcurrentModificationException` | `concurrentModificationExceptionSchema` | `src/models/concurrent-modification-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

