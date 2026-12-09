<!-- Generated file — do not edit; regenerated with the SDK. -->

# Exporttasks — operations

Accessor: `client.exporttasks` · Source: `src/resources/exporttasks.ts` · 4 operations · Request and error types: namespace `Exporttasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelExportTask

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelExportTask(request: Exporttasks.CancelExportTaskRequest, options?: RequestOptions): ApiPromise<CancelExportTaskOutput, Exporttasks.CancelExportTaskError>`
- **Wire**: `DELETE /exporttasks/{taskIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelExportTaskOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Exporttasks.CancelExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Exporttasks.CancelExportTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelExportTaskOutput` | `cancelExportTaskOutputSchema` | `src/models/cancel-export-task-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### getExportTask

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getExportTask(request: Exporttasks.GetExportTaskRequest, options?: RequestOptions): ApiPromise<GetExportTaskOutput, Exporttasks.GetExportTaskError>`
- **Wire**: `GET /exporttasks/{taskIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetExportTaskOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Exporttasks.GetExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Exporttasks.GetExportTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetExportTaskOutput` | `getExportTaskOutputSchema` | `src/models/get-export-task-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### listExportTasks

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listExportTasks(request?: Exporttasks.ListExportTasksRequest, options?: RequestOptions): ApiPromise<ListExportTasksOutput, Exporttasks.ListExportTasksError>`
- **Wire**: `GET /exporttasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListExportTasksOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Exporttasks.ListExportTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Exporttasks.ListExportTasksRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `graphIdentifier` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListExportTasksOutput` | `listExportTasksOutputSchema` | `src/models/list-export-tasks-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### startExportTask

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startExportTask(request?: Exporttasks.StartExportTaskRequest, options?: RequestOptions): ApiPromise<StartExportTaskOutput, Exporttasks.StartExportTaskError>`
- **Wire**: `POST /exporttasks`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartExportTaskOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Exporttasks.StartExportTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Exporttasks.StartExportTaskRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ExporttasksRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ExporttasksRequest` | `exporttasksRequestSchema` | `src/models/exporttasks-request.ts` |
| `StartExportTaskOutput` | `startExportTaskOutputSchema` | `src/models/start-export-task-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

