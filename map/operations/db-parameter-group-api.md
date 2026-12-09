<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbParameterGroupApi — operations

Accessor: `client.dbParameterGroupApi` · Source: `src/resources/db-parameter-group-api.ts` · 5 operations · Request and error types: namespace `DbParameterGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbParameterGroup

- **Signature**: `createDbParameterGroup(request: DbParameterGroupApi.CreateDbParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbParameterGroupApi.CreateDbParameterGroupError>`
- **Wire**: `POST /?Action=CreateDBParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbParameterGroupApi.CreateDbParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbParameterGroupApi.CreateDbParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbParameterGroupRequest` | `actionCreateDbParameterGroupRequestSchema` | `src/models/action-create-db-parameter-group-request.ts` |

### deleteDbParameterGroup

- **Signature**: `deleteDbParameterGroup(request: DbParameterGroupApi.DeleteDbParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbParameterGroupApi.DeleteDbParameterGroupError>`
- **Wire**: `POST /?Action=DeleteDBParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbParameterGroupApi.DeleteDbParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbParameterGroupApi.DeleteDbParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbParameterGroupRequest` | `actionDeleteDbParameterGroupRequestSchema` | `src/models/action-delete-db-parameter-group-request.ts` |

### describeDbParameterGroups

- **Signature**: `describeDbParameterGroups(request: DbParameterGroupApi.DescribeDbParameterGroupsRequest, options?: RequestOptions): ApiPromise<undefined, DbParameterGroupApi.DescribeDbParameterGroupsError>`
- **Wire**: `POST /?Action=DescribeDBParameterGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbParameterGroupApi.DescribeDbParameterGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbParameterGroupApi.DescribeDbParameterGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbParameterGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbParameterGroupsRequest` | `actionDescribeDbParameterGroupsRequestSchema` | `src/models/action-describe-db-parameter-groups-request.ts` |

### modifyDbParameterGroup

- **Signature**: `modifyDbParameterGroup(request: DbParameterGroupApi.ModifyDbParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbParameterGroupApi.ModifyDbParameterGroupError>`
- **Wire**: `POST /?Action=ModifyDBParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbParameterGroupApi.ModifyDbParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbParameterGroupApi.ModifyDbParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbParameterGroupRequest` | `actionModifyDbParameterGroupRequestSchema` | `src/models/action-modify-db-parameter-group-request.ts` |

### resetDbParameterGroup

- **Signature**: `resetDbParameterGroup(request: DbParameterGroupApi.ResetDbParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, DbParameterGroupApi.ResetDbParameterGroupError>`
- **Wire**: `POST /?Action=ResetDBParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbParameterGroupApi.ResetDbParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbParameterGroupApi.ResetDbParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionResetDbParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionResetDbParameterGroupRequest` | `actionResetDbParameterGroupRequestSchema` | `src/models/action-reset-db-parameter-group-request.ts` |

