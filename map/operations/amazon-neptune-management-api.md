<!-- Generated file — do not edit; regenerated with the SDK. -->

# AmazonNeptuneManagementApi — operations

Accessor: `client.amazonNeptuneManagementApi` · Source: `src/resources/amazon-neptune-management-api.ts` · 3 operations · Request and error types: namespace `AmazonNeptuneManagementApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTagsToResource

- **Signature**: `addTagsToResource(request: AmazonNeptuneManagementApi.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise<undefined, AmazonNeptuneManagementApi.AddTagsToResourceError>`
- **Wire**: `POST /?Action=AddTagsToResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `AmazonNeptuneManagementApi.AddTagsToResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonNeptuneManagementApi.AddTagsToResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddTagsToResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddTagsToResourceRequest` | `actionAddTagsToResourceRequestSchema` | `src/models/action-add-tags-to-resource-request.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AmazonNeptuneManagementApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, AmazonNeptuneManagementApi.ListTagsForResourceError>`
- **Wire**: `POST /?Action=ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `AmazonNeptuneManagementApi.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonNeptuneManagementApi.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListTagsForResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListTagsForResourceRequest` | `actionListTagsForResourceRequestSchema` | `src/models/action-list-tags-for-resource-request.ts` |

### listTagsForResource2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResource2(request: AmazonNeptuneManagementApi.ListTagsForResource2Request, options?: RequestOptions): ApiPromise<ListTagsForResourceOutput, AmazonNeptuneManagementApi.ListTagsForResource2Error>`
- **Wire**: `GET /tags/{resourceArn}`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `AmazonNeptuneManagementApi.ListTagsForResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AmazonNeptuneManagementApi.ListTagsForResource2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceOutput` | `listTagsForResourceOutputSchema` | `src/models/list-tags-for-resource-output.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

