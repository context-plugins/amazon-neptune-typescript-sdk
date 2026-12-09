<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 33 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-neptune`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addSourceIdentifierToSubscription

- **Signature**: `addSourceIdentifierToSubscription(request: Operations.AddSourceIdentifierToSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.AddSourceIdentifierToSubscriptionError>`
- **Wire**: `POST /?Action=AddSourceIdentifierToSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.AddSourceIdentifierToSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddSourceIdentifierToSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddSourceIdentifierToSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddSourceIdentifierToSubscriptionRequest` | `actionAddSourceIdentifierToSubscriptionRequestSchema` | `src/models/action-add-source-identifier-to-subscription-request.ts` |

### cancelIndexRebuild

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelIndexRebuild(request: Operations.CancelIndexRebuildRequest, options?: RequestOptions): ApiPromise<CancelIndexRebuildOutput, Operations.CancelIndexRebuildError>`
- **Wire**: `POST /storage/indexes/rebuilds/{rebuildId}/cancel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelIndexRebuildOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.CancelIndexRebuildError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"cancelledByMaintenanceException"` [500] `CancelledByMaintenanceException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelIndexRebuildRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `rebuildId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CancelIndexRebuildOutput` | `cancelIndexRebuildOutputSchema` | `src/models/cancel-index-rebuild-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `CancelledByMaintenanceException` | `cancelledByMaintenanceExceptionSchema` | `src/models/cancelled-by-maintenance-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### copyDbClusterParameterGroup

- **Signature**: `copyDbClusterParameterGroup(request: Operations.CopyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CopyDbClusterParameterGroupError>`
- **Wire**: `POST /?Action=CopyDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.CopyDbClusterParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyDbClusterParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyDbClusterParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyDbClusterParameterGroupRequest` | `actionCopyDbClusterParameterGroupRequestSchema` | `src/models/action-copy-db-cluster-parameter-group-request.ts` |

### copyDbClusterSnapshot

- **Signature**: `copyDbClusterSnapshot(request: Operations.CopyDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CopyDbClusterSnapshotError>`
- **Wire**: `POST /?Action=CopyDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.CopyDbClusterSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyDbClusterSnapshotRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyDbClusterSnapshotRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyDbClusterSnapshotRequest` | `actionCopyDbClusterSnapshotRequestSchema` | `src/models/action-copy-db-cluster-snapshot-request.ts` |

### copyDbParameterGroup

- **Signature**: `copyDbParameterGroup(request: Operations.CopyDbParameterGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CopyDbParameterGroupError>`
- **Wire**: `POST /?Action=CopyDBParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.CopyDbParameterGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CopyDbParameterGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCopyDbParameterGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCopyDbParameterGroupRequest` | `actionCopyDbParameterGroupRequestSchema` | `src/models/action-copy-db-parameter-group-request.ts` |

### deleteDbSubnetGroup

- **Signature**: `deleteDbSubnetGroup(request: Operations.DeleteDbSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteDbSubnetGroupError>`
- **Wire**: `POST /?Action=DeleteDBSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DeleteDbSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteDbSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteDbSubnetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteDbSubnetGroupRequest` | `actionDeleteDbSubnetGroupRequestSchema` | `src/models/action-delete-db-subnet-group-request.ts` |

### deletePropertygraphStatistics

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePropertygraphStatistics(options?: RequestOptions): ApiPromise<DeletePropertygraphStatisticsOutput, Operations.DeletePropertygraphStatisticsError>`
- **Wire**: `DELETE /propertygraph/statistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePropertygraphStatisticsOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DeletePropertygraphStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePropertygraphStatisticsOutput` | `deletePropertygraphStatisticsOutputSchema` | `src/models/delete-propertygraph-statistics-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### describeDbClusterParameters

- **Signature**: `describeDbClusterParameters(request: Operations.DescribeDbClusterParametersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDbClusterParametersError>`
- **Wire**: `POST /?Action=DescribeDBClusterParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DescribeDbClusterParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDbClusterParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterParametersRequest` | `actionDescribeDbClusterParametersRequestSchema` | `src/models/action-describe-db-cluster-parameters-request.ts` |

### describeDbClusterSnapshotAttributes

- **Signature**: `describeDbClusterSnapshotAttributes(request: Operations.DescribeDbClusterSnapshotAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDbClusterSnapshotAttributesError>`
- **Wire**: `POST /?Action=DescribeDBClusterSnapshotAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DescribeDbClusterSnapshotAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDbClusterSnapshotAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbClusterSnapshotAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbClusterSnapshotAttributesRequest` | `actionDescribeDbClusterSnapshotAttributesRequestSchema` | `src/models/action-describe-db-cluster-snapshot-attributes-request.ts` |

### describeDbParameters

- **Signature**: `describeDbParameters(request: Operations.DescribeDbParametersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeDbParametersError>`
- **Wire**: `POST /?Action=DescribeDBParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DescribeDbParametersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeDbParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeDbParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeDbParametersRequest` | `actionDescribeDbParametersRequestSchema` | `src/models/action-describe-db-parameters-request.ts` |

### describeEngineDefaultClusterParameters

- **Signature**: `describeEngineDefaultClusterParameters(request: Operations.DescribeEngineDefaultClusterParametersRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEngineDefaultClusterParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEngineDefaultClusterParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEngineDefaultClusterParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEngineDefaultClusterParametersRequest` | `actionDescribeEngineDefaultClusterParametersRequestSchema` | `src/models/action-describe-engine-default-cluster-parameters-request.ts` |

### describeEngineDefaultParameters

- **Signature**: `describeEngineDefaultParameters(request: Operations.DescribeEngineDefaultParametersRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEngineDefaultParameters`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEngineDefaultParametersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEngineDefaultParametersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEngineDefaultParametersRequest` | `actionDescribeEngineDefaultParametersRequestSchema` | `src/models/action-describe-engine-default-parameters-request.ts` |

### describeEventCategories

- **Signature**: `describeEventCategories(request: Operations.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEventCategories`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEventCategoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEventCategoriesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEventCategoriesRequest` | `actionDescribeEventCategoriesRequestSchema` | `src/models/action-describe-event-categories-request.ts` |

### describeOrderableDbInstanceOptions

- **Signature**: `describeOrderableDbInstanceOptions(request: Operations.DescribeOrderableDbInstanceOptionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeOrderableDBInstanceOptions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeOrderableDbInstanceOptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeOrderableDbInstanceOptionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeOrderableDbInstanceOptionsRequest` | `actionDescribeOrderableDbInstanceOptionsRequestSchema` | `src/models/action-describe-orderable-db-instance-options-request.ts` |

### describeValidDbInstanceModifications

- **Signature**: `describeValidDbInstanceModifications(request: Operations.DescribeValidDbInstanceModificationsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeValidDbInstanceModificationsError>`
- **Wire**: `POST /?Action=DescribeValidDBInstanceModifications`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.DescribeValidDbInstanceModificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeValidDbInstanceModificationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeValidDbInstanceModificationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeValidDbInstanceModificationsRequest` | `actionDescribeValidDbInstanceModificationsRequestSchema` | `src/models/action-describe-valid-db-instance-modifications-request.ts` |

### executeFastReset

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeFastReset(request?: Operations.ExecuteFastResetRequest, options?: RequestOptions): ApiPromise<ExecuteFastResetOutput, Operations.ExecuteFastResetError>`
- **Wire**: `POST /system`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ExecuteFastResetOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.ExecuteFastResetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"constraintViolationException"` [400] `ConstraintViolationException` · `"methodNotAllowedException"` [405] `MethodNotAllowedException` · `"serverShutdownException"` [500] `ServerShutdownException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ExecuteFastResetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SystemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SystemRequest` | `systemRequestSchema` | `src/models/system-request.ts` |
| `ExecuteFastResetOutput` | `executeFastResetOutputSchema` | `src/models/execute-fast-reset-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `ConstraintViolationException` | `constraintViolationExceptionSchema` | `src/models/constraint-violation-exception.ts` |
| `MethodNotAllowedException` | `methodNotAllowedExceptionSchema` | `src/models/method-not-allowed-exception.ts` |
| `ServerShutdownException` | `serverShutdownExceptionSchema` | `src/models/server-shutdown-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### failoverDbCluster

- **Signature**: `failoverDbCluster(request: Operations.FailoverDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.FailoverDbClusterError>`
- **Wire**: `POST /?Action=FailoverDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.FailoverDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.FailoverDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionFailoverDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionFailoverDbClusterRequest` | `actionFailoverDbClusterRequestSchema` | `src/models/action-failover-db-cluster-request.ts` |

### failoverGlobalCluster

- **Signature**: `failoverGlobalCluster(request: Operations.FailoverGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.FailoverGlobalClusterError>`
- **Wire**: `POST /?Action=FailoverGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.FailoverGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.FailoverGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionFailoverGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionFailoverGlobalClusterRequest` | `actionFailoverGlobalClusterRequestSchema` | `src/models/action-failover-global-cluster-request.ts` |

### getGraphSummary

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getGraphSummary(request: Operations.GetGraphSummaryRequest, options?: RequestOptions): ApiPromise<GetGraphSummaryOutput, Operations.GetGraphSummaryError>`
- **Wire**: `GET /summary`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetGraphSummaryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.GetGraphSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetGraphSummaryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `mode` | `query` | `Mode` | no |
| `graphIdentifier` | `header` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Mode` | `modeSchema` | `src/models/mode.ts` |
| `GetGraphSummaryOutput` | `getGraphSummaryOutputSchema` | `src/models/get-graph-summary-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### getPropertygraphSummary

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPropertygraphSummary(request?: Operations.GetPropertygraphSummaryRequest, options?: RequestOptions): ApiPromise<GetPropertygraphSummaryOutput, Operations.GetPropertygraphSummaryError>`
- **Wire**: `GET /propertygraph/statistics/summary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPropertygraphSummaryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.GetPropertygraphSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPropertygraphSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `mode` | `query` | `ModeVariantVcfqqe` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeVariantVcfqqe` | `modeVariantVcfqqeSchema` | `src/models/mode-variant-vcfqqe.ts` |
| `GetPropertygraphSummaryOutput` | `getPropertygraphSummaryOutputSchema` | `src/models/get-propertygraph-summary-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### getRdfGraphSummary

- **Server**: `defaultAmazonNeptuneOpenCypherApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRdfGraphSummary(request?: Operations.GetRdfGraphSummaryRequest, options?: RequestOptions): ApiPromise<GetRdfGraphSummaryOutput, Operations.GetRdfGraphSummaryError>`
- **Wire**: `GET /rdf/statistics/summary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRdfGraphSummaryOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.GetRdfGraphSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"neptuneDbAccessDeniedException"` [403] `NeptuneDbAccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"clientTimeoutException"` [408] `ClientTimeoutException` · `"tooManyRequestsException"` [429] `TooManyRequestsException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRdfGraphSummaryRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `mode` | `query` | `ModeVariantVcfqqe` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeVariantVcfqqe` | `modeVariantVcfqqeSchema` | `src/models/mode-variant-vcfqqe.ts` |
| `GetRdfGraphSummaryOutput` | `getRdfGraphSummaryOutputSchema` | `src/models/get-rdf-graph-summary-output.ts` |
| `NeptuneDbAccessDeniedException` | `neptuneDbAccessDeniedExceptionSchema` | `src/models/neptune-db-access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ClientTimeoutException` | `clientTimeoutExceptionSchema` | `src/models/client-timeout-exception.ts` |
| `TooManyRequestsException` | `tooManyRequestsExceptionSchema` | `src/models/too-many-requests-exception.ts` |

### modifyDbClusterSnapshotAttribute

- **Signature**: `modifyDbClusterSnapshotAttribute(request: Operations.ModifyDbClusterSnapshotAttributeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyDbClusterSnapshotAttributeError>`
- **Wire**: `POST /?Action=ModifyDBClusterSnapshotAttribute`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.ModifyDbClusterSnapshotAttributeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyDbClusterSnapshotAttributeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbClusterSnapshotAttributeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbClusterSnapshotAttributeRequest` | `actionModifyDbClusterSnapshotAttributeRequestSchema` | `src/models/action-modify-db-cluster-snapshot-attribute-request.ts` |

### modifyDbSubnetGroup

- **Signature**: `modifyDbSubnetGroup(request: Operations.ModifyDbSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyDbSubnetGroupError>`
- **Wire**: `POST /?Action=ModifyDBSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.ModifyDbSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyDbSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyDbSubnetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyDbSubnetGroupRequest` | `actionModifyDbSubnetGroupRequestSchema` | `src/models/action-modify-db-subnet-group-request.ts` |

### promoteReadReplicaDbCluster

- **Signature**: `promoteReadReplicaDbCluster(request: Operations.PromoteReadReplicaDbClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PromoteReadReplicaDbClusterError>`
- **Wire**: `POST /?Action=PromoteReadReplicaDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.PromoteReadReplicaDbClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PromoteReadReplicaDbClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPromoteReadReplicaDbClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPromoteReadReplicaDbClusterRequest` | `actionPromoteReadReplicaDbClusterRequestSchema` | `src/models/action-promote-read-replica-db-cluster-request.ts` |

### rebootDbInstance

- **Signature**: `rebootDbInstance(request: Operations.RebootDbInstanceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RebootDbInstanceError>`
- **Wire**: `POST /?Action=RebootDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.RebootDbInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootDbInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRebootDbInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRebootDbInstanceRequest` | `actionRebootDbInstanceRequestSchema` | `src/models/action-reboot-db-instance-request.ts` |

### removeFromGlobalCluster

- **Signature**: `removeFromGlobalCluster(request: Operations.RemoveFromGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveFromGlobalClusterError>`
- **Wire**: `POST /?Action=RemoveFromGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.RemoveFromGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveFromGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveFromGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveFromGlobalClusterRequest` | `actionRemoveFromGlobalClusterRequestSchema` | `src/models/action-remove-from-global-cluster-request.ts` |

### removeSourceIdentifierFromSubscription

- **Signature**: `removeSourceIdentifierFromSubscription(request: Operations.RemoveSourceIdentifierFromSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveSourceIdentifierFromSubscriptionError>`
- **Wire**: `POST /?Action=RemoveSourceIdentifierFromSubscription`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.RemoveSourceIdentifierFromSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveSourceIdentifierFromSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveSourceIdentifierFromSubscriptionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveSourceIdentifierFromSubscriptionRequest` | `actionRemoveSourceIdentifierFromSubscriptionRequestSchema` | `src/models/action-remove-source-identifier-from-subscription-request.ts` |

### removeTagsFromResource

- **Signature**: `removeTagsFromResource(request: Operations.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveTagsFromResourceError>`
- **Wire**: `POST /?Action=RemoveTagsFromResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.RemoveTagsFromResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveTagsFromResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveTagsFromResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveTagsFromResourceRequest` | `actionRemoveTagsFromResourceRequestSchema` | `src/models/action-remove-tags-from-resource-request.ts` |

### startGraph

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startGraph(request: Operations.StartGraphRequest, options?: RequestOptions): ApiPromise<StartGraphOutput, Operations.StartGraphError>`
- **Wire**: `POST /graphs/{graphIdentifier}/start`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartGraphOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.StartGraphError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartGraphRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `graphIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartGraphOutput` | `startGraphOutputSchema` | `src/models/start-graph-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### stopGraph

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopGraph(request: Operations.StopGraphRequest, options?: RequestOptions): ApiPromise<StopGraphOutput, Operations.StopGraphError>`
- **Wire**: `POST /graphs/{graphIdentifier}/stop`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopGraphOutput`
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.StopGraphError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopGraphRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `graphIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopGraphOutput` | `stopGraphOutputSchema` | `src/models/stop-graph-output.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### switchoverGlobalCluster

- **Signature**: `switchoverGlobalCluster(request: Operations.SwitchoverGlobalClusterRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SwitchoverGlobalClusterError>`
- **Wire**: `POST /?Action=SwitchoverGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.SwitchoverGlobalClusterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SwitchoverGlobalClusterRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSwitchoverGlobalClusterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSwitchoverGlobalClusterRequest` | `actionSwitchoverGlobalClusterRequestSchema` | `src/models/action-switchover-global-cluster-request.ts` |

### tagResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceError>`
- **Wire**: `POST /tags/{resourceArn}`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `body` | `body` | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

### untagResource

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceError>`
- **Wire**: `DELETE /tags/{resourceArn}`
- **Auth**: `sigv4NeptuneGraph`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonNeptuneError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationExceptionAmazonNeptuneExporttasksApi"` [400] `ValidationExceptionAmazonNeptuneExporttasksApi` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `resourceArn` | `path` | `string` | yes |
| `tagKeys` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationExceptionAmazonNeptuneExporttasksApi` | `validationExceptionAmazonNeptuneExporttasksApiSchema` | `src/models/validation-exception-amazon-neptune-exporttasks-api.ts` |

