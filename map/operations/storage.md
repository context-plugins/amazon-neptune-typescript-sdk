<!-- Generated file — do not edit; regenerated with the SDK. -->

# Storage — operations

Accessor: `client.storage` · Source: `src/resources/storage.ts` · 4 operations · Request and error types: namespace `Storage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getIndexRebuildStatus

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getIndexRebuildStatus(request: Storage.GetIndexRebuildStatusRequest, options?: RequestOptions): ApiPromise<GetIndexRebuildStatusOutput, Storage.GetIndexRebuildStatusError>`
- **Wire**: `GET /storage/indexes/rebuilds/{rebuildId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIndexRebuildStatusOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Storage.GetIndexRebuildStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"internalFailureException"` [500] `InternalFailureException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Storage.GetIndexRebuildStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `rebuildId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIndexRebuildStatusOutput` | `getIndexRebuildStatusOutputSchema` | `src/models/get-index-rebuild-status-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getStorageInfo

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStorageInfo(options?: RequestOptions): ApiPromise<GetStorageOutput, Storage.GetStorageInfoError>`
- **Wire**: `GET /storage/info`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStorageOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Storage.GetStorageInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"internalFailureException"` [500] `InternalFailureException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStorageOutput` | `getStorageOutputSchema` | `src/models/get-storage-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### listIndexRebuilds

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIndexRebuilds(options?: RequestOptions): ApiPromise<ListIndexRebuildsOutput, Storage.ListIndexRebuildsError>`
- **Wire**: `GET /storage/indexes/rebuilds`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIndexRebuildsOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Storage.ListIndexRebuildsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"internalFailureException"` [500] `InternalFailureException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIndexRebuildsOutput` | `listIndexRebuildsOutputSchema` | `src/models/list-index-rebuilds-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### startIndexRebuild

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startIndexRebuild(request?: Storage.StartIndexRebuildRequest, options?: RequestOptions): ApiPromise<StartIndexRebuildOutput, Storage.StartIndexRebuildError>`
- **Wire**: `POST /storage/indexes/rebuilds`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartIndexRebuildOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Storage.StartIndexRebuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"concurrentModificationException"` [500] `ConcurrentModificationException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"neptuneDbResourceNotFoundException"` [404] `NeptuneDbResourceNotFoundException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Storage.StartIndexRebuildRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scope` | `query` | `ScopeStartIndexRebuild` | no |
| `concurrency` | `query` | `number` | no |
| `writeBufferSize` | `query` | `WriteBufferSizeStartIndexRebuild` | no |
| `body` | `body` | `StorageIndexesRebuildsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScopeStartIndexRebuild` | `scopeStartIndexRebuildSchema` | `src/models/scope-start-index-rebuild.ts` |
| `WriteBufferSizeStartIndexRebuild` | `writeBufferSizeStartIndexRebuildSchema` | `src/models/write-buffer-size-start-index-rebuild.ts` |
| `StorageIndexesRebuildsRequest` | `storageIndexesRebuildsRequestSchema` | `src/models/storage-indexes-rebuilds-request.ts` |
| `StartIndexRebuildOutput` | `startIndexRebuildOutputSchema` | `src/models/start-index-rebuild-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConcurrentModificationException` | `concurrentModificationExceptionSchema` | `src/models/concurrent-modification-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `NeptuneDbResourceNotFoundException` | `neptuneDbResourceNotFoundExceptionSchema` | `src/models/neptune-db-resource-not-found-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

