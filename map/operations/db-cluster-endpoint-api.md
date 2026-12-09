<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterEndpointApi — operations

Accessor: `client.dbClusterEndpointApi` · Source: `src/resources/db-cluster-endpoint-api.ts` · 4 operations · Request and error types: namespace `DbClusterEndpointApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterEndpoint

- **Signature**: `createDbClusterEndpoint(request: DbClusterEndpointApi.CreateDbClusterEndpointRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterEndpointApi.CreateDbClusterEndpointError>`
- **Wire**: `POST /?Action=CreateDBClusterEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbClusterEndpointApi.CreateDbClusterEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterEndpointApi.CreateDbClusterEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateDbClusterEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateDbClusterEndpointRequest` | `actionCreateDbClusterEndpointRequestSchema` | `src/models/action-create-db-cluster-endpoint-request.ts` |

### deleteDbClusterEndpoint

- **Signature**: `deleteDbClusterEndpoint(request: DbClusterEndpointApi.DeleteDbClusterEndpointRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterEndpointApi.DeleteDbClusterEndpointError>`
- **Wire**: `POST /?Action=DeleteDBClusterEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbClusterEndpointApi.DeleteDbClusterEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterEndpointApi.DeleteDbClusterEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbClusterEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbClusterEndpointRequest` | `actionDeleteDbClusterEndpointRequestSchema` | `src/models/action-delete-db-cluster-endpoint-request.ts` |

### describeDbClusterEndpoints

- **Signature**: `describeDbClusterEndpoints(request: DbClusterEndpointApi.DescribeDbClusterEndpointsRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterEndpointApi.DescribeDbClusterEndpointsError>`
- **Wire**: `POST /?Action=DescribeDBClusterEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbClusterEndpointApi.DescribeDbClusterEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterEndpointApi.DescribeDbClusterEndpointsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterEndpointsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterEndpointsRequest` | `actionDescribeDbClusterEndpointsRequestSchema` | `src/models/action-describe-db-cluster-endpoints-request.ts` |

### modifyDbClusterEndpoint

- **Signature**: `modifyDbClusterEndpoint(request: DbClusterEndpointApi.ModifyDbClusterEndpointRequest, options?: RequestOptions): ApiPromise<undefined, DbClusterEndpointApi.ModifyDbClusterEndpointError>`
- **Wire**: `POST /?Action=ModifyDBClusterEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `DbClusterEndpointApi.ModifyDbClusterEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DbClusterEndpointApi.ModifyDbClusterEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbClusterEndpointRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbClusterEndpointRequest` | `actionModifyDbClusterEndpointRequestSchema` | `src/models/action-modify-db-cluster-endpoint-request.ts` |

