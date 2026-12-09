# Reference

> Source: [AmazonNeptuneClient](src/client.ts)

## AmazonNeptuneManagementApi

> Source: [AmazonNeptuneManagementApi](src/resources/amazon-neptune-management-api.ts)

<details>
<summary><code>addTagsToResource(request: AmazonNeptuneManagementApi.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonNeptuneManagementApi.AddTagsToResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonNeptuneManagementApi.addTagsToResource({
    body2: { resourceName: "some example string", tags: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonNeptuneManagementApi.AddTagsToResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonNeptuneManagementApi
  .addTagsToResource({ body2: { resourceName: "some example string", tags: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddTagsToResourceRequest](src/models/action-add-tags-to-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonNeptuneManagementApi.addTagsToResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonNeptuneManagementApi.AddTagsToResourceError](src/resources/amazon-neptune-management-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonNeptuneManagementApi.addTagsToResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonNeptuneManagementApi.AddTagsToResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AmazonNeptuneManagementApi.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AmazonNeptuneManagementApi.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags on an Amazon Neptune resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.amazonNeptuneManagementApi.listTagsForResource({
    body2: { resourceName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type AmazonNeptuneManagementApi.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonNeptuneManagementApi
  .listTagsForResource({ body2: { resourceName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListTagsForResourceRequest](src/models/action-list-tags-for-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonNeptuneManagementApi.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AmazonNeptuneManagementApi.ListTagsForResourceError](src/resources/amazon-neptune-management-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonNeptuneManagementApi.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AmazonNeptuneManagementApi.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource2(request: AmazonNeptuneManagementApi.ListTagsForResource2Request, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, AmazonNeptuneManagementApi.ListTagsForResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tags associated with a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.amazonNeptuneManagementApi.listTagsForResource2({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type AmazonNeptuneManagementApi.ListTagsForResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.amazonNeptuneManagementApi
  .listTagsForResource2({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.amazonNeptuneManagementApi.listTagsForResource2(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[AmazonNeptuneManagementApi.ListTagsForResource2Error](src/resources/amazon-neptune-management-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.amazonNeptuneManagementApi.listTagsForResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, AmazonNeptuneManagementApi.ListTagsForResource2Error&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterEndpointApi

> Source: [DbClusterEndpointApi](src/resources/db-cluster-endpoint-api.ts)

<details>
<summary><code>createDbClusterEndpoint(request: DbClusterEndpointApi.CreateDbClusterEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterEndpointApi.CreateDbClusterEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterEndpointApi.createDbClusterEndpoint({
    body2: {
      dbClusterIdentifier: "some example string",
      dbClusterEndpointIdentifier: "some example string",
      endpointType: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterEndpointApi.CreateDbClusterEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpointApi
  .createDbClusterEndpoint({
    body2: {
      dbClusterIdentifier: "some example string",
      dbClusterEndpointIdentifier: "some example string",
      endpointType: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterEndpointRequest](src/models/action-create-db-cluster-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpointApi.createDbClusterEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterEndpointApi.CreateDbClusterEndpointError](src/resources/db-cluster-endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterEndpointApi.createDbClusterEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterEndpointApi.CreateDbClusterEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbClusterEndpoint(request: DbClusterEndpointApi.DeleteDbClusterEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterEndpointApi.DeleteDbClusterEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterEndpointApi.deleteDbClusterEndpoint({
    body2: { dbClusterEndpointIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterEndpointApi.DeleteDbClusterEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpointApi
  .deleteDbClusterEndpoint({ body2: { dbClusterEndpointIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterEndpointRequest](src/models/action-delete-db-cluster-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpointApi.deleteDbClusterEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterEndpointApi.DeleteDbClusterEndpointError](src/resources/db-cluster-endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterEndpointApi.deleteDbClusterEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterEndpointApi.DeleteDbClusterEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterEndpoints(request: DbClusterEndpointApi.DescribeDbClusterEndpointsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterEndpointApi.DescribeDbClusterEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about endpoints for an Amazon Neptune DB cluster. This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterEndpointApi.describeDbClusterEndpoints({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterEndpointApi.DescribeDbClusterEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpointApi.describeDbClusterEndpoints({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterEndpointsRequest](src/models/action-describe-db-cluster-endpoints-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpointApi.describeDbClusterEndpoints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterEndpointApi.DescribeDbClusterEndpointsError](src/resources/db-cluster-endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterEndpointApi.describeDbClusterEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterEndpointApi.DescribeDbClusterEndpointsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbClusterEndpoint(request: DbClusterEndpointApi.ModifyDbClusterEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterEndpointApi.ModifyDbClusterEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the properties of an endpoint in an Amazon Neptune DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterEndpointApi.modifyDbClusterEndpoint({
    body2: { dbClusterEndpointIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterEndpointApi.ModifyDbClusterEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpointApi
  .modifyDbClusterEndpoint({ body2: { dbClusterEndpointIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterEndpointRequest](src/models/action-modify-db-cluster-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpointApi.modifyDbClusterEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterEndpointApi.ModifyDbClusterEndpointError](src/resources/db-cluster-endpoint-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterEndpointApi.modifyDbClusterEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterEndpointApi.ModifyDbClusterEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterParameterGroupApi

> Source: [DbClusterParameterGroupApi](src/resources/db-cluster-parameter-group-api.ts)

<details>
<summary><code>createDbClusterParameterGroup(request: DbClusterParameterGroupApi.CreateDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DB cluster parameter group. Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster. A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using ModifyDBClusterParameterGroup. Once you've created a DB cluster parameter group, you need to associate it with your DB cluster using ModifyDBCluster. When you associate a new DB cluster parameter group with a running DB cluster, you need to reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect. After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cl

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.createDbClusterParameterGroup({
    body2: {
      dbClusterParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.CreateDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .createDbClusterParameterGroup({
    body2: {
      dbClusterParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbClusterParameterGroupRequest](src/models/action-create-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.createDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.CreateDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.createDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.CreateDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbClusterParameterGroup(request: DbClusterParameterGroupApi.DeleteDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .deleteDbClusterParameterGroup({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbClusterParameterGroupRequest](src/models/action-delete-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.deleteDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.DeleteDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterParameterGroups(request: DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DBClusterParameterGroup descriptions. If a DBClusterParameterGroupName parameter is specified, the list will contain only the description of the specified DB cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .describeDbClusterParameterGroups({ body2: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterParameterGroupsRequest](src/models/action-describe-db-cluster-parameter-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.describeDbClusterParameterGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.DescribeDbClusterParameterGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbClusterParameterGroup(request: DbClusterParameterGroupApi.ModifyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect. After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the character_set_database parameter. You can use the Parameter Groups option of the Amazon Neptune console or the DescribeDBClusterParameters command to verify that your DB cluster parameter group has been created or modified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string", parameters: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .modifyDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string", parameters: [{}] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterParameterGroupRequest](src/models/action-modify-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.modifyDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.ModifyDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetDbClusterParameterGroup(request: DbClusterParameterGroupApi.ResetDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: ParameterName and ApplyMethod. To reset the entire DB cluster parameter group, specify the DBClusterParameterGroupName and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request. You must call RebootDBInstance for every DB instance in your DB cluster that you want the updated static parameter to apply to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbClusterParameterGroupApi.ResetDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroupApi
  .resetDbClusterParameterGroup({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionResetDbClusterParameterGroupRequest](src/models/action-reset-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbClusterParameterGroupApi.ResetDbClusterParameterGroupError](src/resources/db-cluster-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbClusterParameterGroupApi.resetDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbClusterParameterGroupApi.ResetDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbParameterGroupApi

> Source: [DbParameterGroupApi](src/resources/db-parameter-group-api.ts)

<details>
<summary><code>createDbParameterGroup(request: DbParameterGroupApi.CreateDbParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbParameterGroupApi.CreateDbParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DB parameter group. A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using ModifyDBParameterGroup. Once you've created a DB parameter group, you need to associate it with your DB instance using ModifyDBInstance. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect. After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the character_set_database parameter. You can use the Parameter Groups option of the Amazon Neptune console or the Descr

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbParameterGroupApi.createDbParameterGroup({
    body2: {
      dbParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbParameterGroupApi.CreateDbParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbParameterGroupApi
  .createDbParameterGroup({
    body2: {
      dbParameterGroupName: "some example string",
      dbParameterGroupFamily: "some example string",
      description: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateDbParameterGroupRequest](src/models/action-create-db-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbParameterGroupApi.createDbParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbParameterGroupApi.CreateDbParameterGroupError](src/resources/db-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbParameterGroupApi.createDbParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbParameterGroupApi.CreateDbParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbParameterGroup(request: DbParameterGroupApi.DeleteDbParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbParameterGroupApi.DeleteDbParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbParameterGroupApi.deleteDbParameterGroup({
    body2: { dbParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbParameterGroupApi.DeleteDbParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbParameterGroupApi
  .deleteDbParameterGroup({ body2: { dbParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbParameterGroupRequest](src/models/action-delete-db-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbParameterGroupApi.deleteDbParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbParameterGroupApi.DeleteDbParameterGroupError](src/resources/db-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbParameterGroupApi.deleteDbParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbParameterGroupApi.DeleteDbParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbParameterGroups(request: DbParameterGroupApi.DescribeDbParameterGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbParameterGroupApi.DescribeDbParameterGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DBParameterGroup descriptions. If a DBParameterGroupName is specified, the list will contain only the description of the specified DB parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbParameterGroupApi.describeDbParameterGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type DbParameterGroupApi.DescribeDbParameterGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbParameterGroupApi.describeDbParameterGroups({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbParameterGroupsRequest](src/models/action-describe-db-parameter-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbParameterGroupApi.describeDbParameterGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbParameterGroupApi.DescribeDbParameterGroupsError](src/resources/db-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbParameterGroupApi.describeDbParameterGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbParameterGroupApi.DescribeDbParameterGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbParameterGroup(request: DbParameterGroupApi.ModifyDbParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbParameterGroupApi.ModifyDbParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: ParameterName, ParameterValue, and ApplyMethod. A maximum of 20 parameters can be modified in a single request. Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect. After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the character_set_database parameter. You can use the Parameter Groups option of the Amazon Neptune console or the DescribeDBParameters command to verify that your DB parameter group has been created or modified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbParameterGroupApi.modifyDbParameterGroup({
    body2: { dbParameterGroupName: "some example string", parameters: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbParameterGroupApi.ModifyDbParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbParameterGroupApi
  .modifyDbParameterGroup({ body2: { dbParameterGroupName: "some example string", parameters: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbParameterGroupRequest](src/models/action-modify-db-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbParameterGroupApi.modifyDbParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbParameterGroupApi.ModifyDbParameterGroupError](src/resources/db-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbParameterGroupApi.modifyDbParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbParameterGroupApi.ModifyDbParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetDbParameterGroup(request: DbParameterGroupApi.ResetDbParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, DbParameterGroupApi.ResetDbParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: ParameterName and ApplyMethod. To reset the entire DB parameter group, specify the DBParameterGroup name and ResetAllParameters parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to pending-reboot to take effect on the next DB instance restart or RebootDBInstance request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dbParameterGroupApi.resetDbParameterGroup({
    body2: { dbParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type DbParameterGroupApi.ResetDbParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbParameterGroupApi
  .resetDbParameterGroup({ body2: { dbParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionResetDbParameterGroupRequest](src/models/action-reset-db-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbParameterGroupApi.resetDbParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DbParameterGroupApi.ResetDbParameterGroupError](src/resources/db-parameter-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dbParameterGroupApi.resetDbParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DbParameterGroupApi.ResetDbParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EventSubscriptionApi

> Source: [EventSubscriptionApi](src/resources/event-subscription-api.ts)

<details>
<summary><code>createEventSubscription(request: EventSubscriptionApi.CreateEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.CreateEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console. You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup. If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer accoun

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.createEventSubscription({
    body2: { subscriptionName: "some example string", snsTopicArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.CreateEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .createEventSubscription({
    body2: { subscriptionName: "some example string", snsTopicArn: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateEventSubscriptionRequest](src/models/action-create-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.createEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.CreateEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.createEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.CreateEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventSubscription(request: EventSubscriptionApi.DeleteEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.DeleteEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.deleteEventSubscription({
    body2: { subscriptionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.DeleteEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .deleteEventSubscription({ body2: { subscriptionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteEventSubscriptionRequest](src/models/action-delete-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.deleteEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.DeleteEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.deleteEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.DeleteEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventSubscriptions(request: EventSubscriptionApi.DescribeEventSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.DescribeEventSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. If you specify a SubscriptionName, lists the description for that subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.describeEventSubscriptions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.DescribeEventSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi.describeEventSubscriptions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventSubscriptionsRequest](src/models/action-describe-event-subscriptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.describeEventSubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.DescribeEventSubscriptionsError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.describeEventSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.DescribeEventSubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyEventSubscription(request: EventSubscriptionApi.ModifyEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, EventSubscriptionApi.ModifyEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the AddSourceIdentifierToSubscription and RemoveSourceIdentifierFromSubscription calls. You can see a list of the event categories for a given SourceType by using the DescribeEventCategories action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.eventSubscriptionApi.modifyEventSubscription({
    body2: { subscriptionName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type EventSubscriptionApi.ModifyEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.eventSubscriptionApi
  .modifyEventSubscription({ body2: { subscriptionName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyEventSubscriptionRequest](src/models/action-modify-event-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.eventSubscriptionApi.modifyEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EventSubscriptionApi.ModifyEventSubscriptionError](src/resources/event-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.eventSubscriptionApi.modifyEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EventSubscriptionApi.ModifyEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Exporttasks

> Source: [Exporttasks](src/resources/exporttasks.ts)

<details>
<summary><code>cancelExportTask(request: Exporttasks.CancelExportTaskRequest, options?: RequestOptions): ApiPromise&lt;CancelExportTaskOutput, Exporttasks.CancelExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancel the specified export task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.exporttasks.cancelExportTask({ taskIdentifier: "some example string" });
  // TODO: Handle 'response' of type CancelExportTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Exporttasks.CancelExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exporttasks
  .cancelExportTask({ taskIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelExportTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskIdentifier</code> | <code>string</code> | The unique identifier of the export task. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exporttasks.cancelExportTask(request)`

- **OnSuccess**: <code>[CancelExportTaskOutput](src/models/cancel-export-task-output.ts)</code>
- **OnError**: throws <code>[Exporttasks.CancelExportTaskError](src/resources/exporttasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exporttasks.cancelExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelExportTaskOutput, Exporttasks.CancelExportTaskError&gt;</code>, with `result.value` of type <code>[CancelExportTaskOutput](src/models/cancel-export-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExportTask(request: Exporttasks.GetExportTaskRequest, options?: RequestOptions): ApiPromise&lt;GetExportTaskOutput, Exporttasks.GetExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a specified export task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.exporttasks.getExportTask({ taskIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetExportTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Exporttasks.GetExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exporttasks
  .getExportTask({ taskIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetExportTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>taskIdentifier</code> | <code>string</code> | The unique identifier of the export task. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exporttasks.getExportTask(request)`

- **OnSuccess**: <code>[GetExportTaskOutput](src/models/get-export-task-output.ts)</code>
- **OnError**: throws <code>[Exporttasks.GetExportTaskError](src/resources/exporttasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exporttasks.getExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetExportTaskOutput, Exporttasks.GetExportTaskError&gt;</code>, with `result.value` of type <code>[GetExportTaskOutput](src/models/get-export-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExportTasks(request?: Exporttasks.ListExportTasksRequest, options?: RequestOptions): ApiPromise&lt;ListExportTasksOutput, Exporttasks.ListExportTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of export tasks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.exporttasks.listExportTasks();
  // TODO: Handle 'response' of type ListExportTasksOutput
} catch (err) {
  // TODO: Handle 'err' of type Exporttasks.ListExportTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exporttasks.listExportTasks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExportTasksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>graphIdentifier?</code> | <code>string</code> | The unique identifier of the Neptune Analytics graph. |
| <code>nextToken?</code> | <code>string</code> | Pagination token used to paginate input. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of export tasks to return. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exporttasks.listExportTasks(request)`

- **OnSuccess**: <code>[ListExportTasksOutput](src/models/list-export-tasks-output.ts)</code>
- **OnError**: throws <code>[Exporttasks.ListExportTasksError](src/resources/exporttasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exporttasks.listExportTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExportTasksOutput, Exporttasks.ListExportTasksError&gt;</code>, with `result.value` of type <code>[ListExportTasksOutput](src/models/list-export-tasks-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startExportTask(request?: Exporttasks.StartExportTaskRequest, options?: RequestOptions): ApiPromise&lt;StartExportTaskOutput, Exporttasks.StartExportTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Export data from an existing Neptune Analytics graph to Amazon S3. The graph state should be AVAILABLE.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.exporttasks.startExportTask();
  // TODO: Handle 'response' of type StartExportTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Exporttasks.StartExportTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exporttasks.startExportTask().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartExportTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ExporttasksRequest](src/models/exporttasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exporttasks.startExportTask(request)`

- **OnSuccess**: <code>[StartExportTaskOutput](src/models/start-export-task-output.ts)</code>
- **OnError**: throws <code>[Exporttasks.StartExportTaskError](src/resources/exporttasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exporttasks.startExportTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartExportTaskOutput, Exporttasks.StartExportTaskError&gt;</code>, with `result.value` of type <code>[StartExportTaskOutput](src/models/start-export-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OpenCypher

> Source: [OpenCypher](src/resources/open-cypher.ts)

<details>
<summary><code>cancelOpenCypherQuery(request: OpenCypher.CancelOpenCypherQueryRequest, options?: RequestOptions): ApiPromise&lt;CancelOpenCypherQueryOutput, OpenCypher.CancelOpenCypherQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a specified openCypher query. See Neptune openCypher status endpoint for more information. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:CancelQuery IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openCypher.cancelOpenCypherQuery({ queryId: "some example string" });
  // TODO: Handle 'response' of type CancelOpenCypherQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type OpenCypher.CancelOpenCypherQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openCypher
  .cancelOpenCypherQuery({ queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelOpenCypherQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryId</code> | <code>string</code> | The unique ID of the openCypher query to cancel. |
| <code>silent?</code> | <code>boolean</code> | If set to TRUE, causes the cancelation of the openCypher query to happen silently. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openCypher.cancelOpenCypherQuery(request)`

- **OnSuccess**: <code>[CancelOpenCypherQueryOutput](src/models/cancel-open-cypher-query-output.ts)</code>
- **OnError**: throws <code>[OpenCypher.CancelOpenCypherQueryError](src/resources/open-cypher.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openCypher.cancelOpenCypherQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelOpenCypherQueryOutput, OpenCypher.CancelOpenCypherQueryError&gt;</code>, with `result.value` of type <code>[CancelOpenCypherQueryOutput](src/models/cancel-open-cypher-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeOpenCypherExplainQuery(request?: OpenCypher.ExecuteOpenCypherExplainQueryRequest, options?: RequestOptions): ApiPromise&lt;ExecuteOpenCypherExplainQueryOutput, OpenCypher.ExecuteOpenCypherExplainQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes an openCypher explain request. See The openCypher explain feature for more information. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:ReadDataViaQuery IAM action in that cluster. Note that the neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access policy statements).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openCypher.executeOpenCypherExplainQuery();
  // TODO: Handle 'response' of type ExecuteOpenCypherExplainQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type OpenCypher.ExecuteOpenCypherExplainQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openCypher.executeOpenCypherExplainQuery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteOpenCypherExplainQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpencypherExplainRequest](src/models/opencypher-explain-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openCypher.executeOpenCypherExplainQuery(request)`

- **OnSuccess**: <code>[ExecuteOpenCypherExplainQueryOutput](src/models/execute-open-cypher-explain-query-output.ts)</code>
- **OnError**: throws <code>[OpenCypher.ExecuteOpenCypherExplainQueryError](src/resources/open-cypher.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openCypher.executeOpenCypherExplainQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteOpenCypherExplainQueryOutput, OpenCypher.ExecuteOpenCypherExplainQueryError&gt;</code>, with `result.value` of type <code>[ExecuteOpenCypherExplainQueryOutput](src/models/execute-open-cypher-explain-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeOpenCypherQuery(request?: OpenCypher.ExecuteOpenCypherQueryRequest, options?: RequestOptions): ApiPromise&lt;ExecuteOpenCypherQueryOutput, OpenCypher.ExecuteOpenCypherQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes an openCypher query. See Accessing the Neptune Graph with openCypher for more information. Neptune supports building graph applications using openCypher, which is currently one of the most popular query languages among developers working with graph databases. Developers, business analysts, and data scientists like openCypher's declarative, SQL-inspired syntax because it provides a familiar structure in which to querying property graphs. The openCypher language was originally developed by Neo4j, then open-sourced in 2015 and contributed to the openCypher project under an Apache 2 open-source license. Note that when invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows one of the following IAM actions in that cluster, depending on the query: neptune-db:ReadDataViaQuery neptune-db:WriteDataViaQuery neptune-db:DeleteDataViaQuery Note also that the neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access policy statements).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openCypher.executeOpenCypherQuery();
  // TODO: Handle 'response' of type ExecuteOpenCypherQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type OpenCypher.ExecuteOpenCypherQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openCypher.executeOpenCypherQuery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteOpenCypherQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OpencypherRequest](src/models/opencypher-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openCypher.executeOpenCypherQuery(request)`

- **OnSuccess**: <code>[ExecuteOpenCypherQueryOutput](src/models/execute-open-cypher-query-output.ts)</code>
- **OnError**: throws <code>[OpenCypher.ExecuteOpenCypherQueryError](src/resources/open-cypher.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openCypher.executeOpenCypherQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteOpenCypherQueryOutput, OpenCypher.ExecuteOpenCypherQueryError&gt;</code>, with `result.value` of type <code>[ExecuteOpenCypherQueryOutput](src/models/execute-open-cypher-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenCypherQueryStatus(request: OpenCypher.GetOpenCypherQueryStatusRequest, options?: RequestOptions): ApiPromise&lt;GetOpenCypherQueryStatusOutput, OpenCypher.GetOpenCypherQueryStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of a specified openCypher query. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetQueryStatus IAM action in that cluster. Note that the neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access policy statements).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openCypher.getOpenCypherQueryStatus({ queryId: "some example string" });
  // TODO: Handle 'response' of type GetOpenCypherQueryStatusOutput
} catch (err) {
  // TODO: Handle 'err' of type OpenCypher.GetOpenCypherQueryStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openCypher
  .getOpenCypherQueryStatus({ queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOpenCypherQueryStatusOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>queryId</code> | <code>string</code> | The unique ID of the openCypher query for which to retrieve the query status. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openCypher.getOpenCypherQueryStatus(request)`

- **OnSuccess**: <code>[GetOpenCypherQueryStatusOutput](src/models/get-open-cypher-query-status-output.ts)</code>
- **OnError**: throws <code>[OpenCypher.GetOpenCypherQueryStatusError](src/resources/open-cypher.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openCypher.getOpenCypherQueryStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOpenCypherQueryStatusOutput, OpenCypher.GetOpenCypherQueryStatusError&gt;</code>, with `result.value` of type <code>[GetOpenCypherQueryStatusOutput](src/models/get-open-cypher-query-status-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOpenCypherQueries(request?: OpenCypher.ListOpenCypherQueriesRequest, options?: RequestOptions): ApiPromise&lt;ListOpenCypherQueriesOutput, OpenCypher.ListOpenCypherQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists active openCypher queries. See Neptune openCypher status endpoint for more information. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetQueryStatus IAM action in that cluster. Note that the neptune-db:QueryLanguage:OpenCypher IAM condition key can be used in the policy document to restrict the use of openCypher queries (see Condition keys available in Neptune IAM data-access policy statements).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.openCypher.listOpenCypherQueries();
  // TODO: Handle 'response' of type ListOpenCypherQueriesOutput
} catch (err) {
  // TODO: Handle 'err' of type OpenCypher.ListOpenCypherQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.openCypher.listOpenCypherQueries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOpenCypherQueriesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>includeWaiting?</code> | <code>boolean</code> | When set to TRUE and other parameters are not present, causes status information to be returned for waiting queries as well as for running queries. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.openCypher.listOpenCypherQueries(request)`

- **OnSuccess**: <code>[ListOpenCypherQueriesOutput](src/models/list-open-cypher-queries-output.ts)</code>
- **OnError**: throws <code>[OpenCypher.ListOpenCypherQueriesError](src/resources/open-cypher.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.openCypher.listOpenCypherQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOpenCypherQueriesOutput, OpenCypher.ListOpenCypherQueriesError&gt;</code>, with `result.value` of type <code>[ListOpenCypherQueriesOutput](src/models/list-open-cypher-queries-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addSourceIdentifierToSubscription(request: Operations.AddSourceIdentifierToSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddSourceIdentifierToSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a source identifier to an existing event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addSourceIdentifierToSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddSourceIdentifierToSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addSourceIdentifierToSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddSourceIdentifierToSubscriptionRequest](src/models/action-add-source-identifier-to-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addSourceIdentifierToSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddSourceIdentifierToSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addSourceIdentifierToSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddSourceIdentifierToSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelIndexRebuild(request: Operations.CancelIndexRebuildRequest, options?: RequestOptions): ApiPromise&lt;CancelIndexRebuildOutput, Operations.CancelIndexRebuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an in-progress index rebuild operation. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:CancelIndexRebuild IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.cancelIndexRebuild({ rebuildId: "some example string" });
  // TODO: Handle 'response' of type CancelIndexRebuildOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelIndexRebuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.cancelIndexRebuild({ rebuildId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelIndexRebuildOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>rebuildId</code> | <code>string</code> | The unique identifier of the index rebuild job to cancel. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelIndexRebuild(request)`

- **OnSuccess**: <code>[CancelIndexRebuildOutput](src/models/cancel-index-rebuild-output.ts)</code>
- **OnError**: throws <code>[Operations.CancelIndexRebuildError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelIndexRebuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelIndexRebuildOutput, Operations.CancelIndexRebuildError&gt;</code>, with `result.value` of type <code>[CancelIndexRebuildOutput](src/models/cancel-index-rebuild-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyDbClusterParameterGroup(request: Operations.CopyDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyDbClusterParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies the specified DB cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyDbClusterParameterGroup({
    body2: {
      sourceDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupDescription: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyDbClusterParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyDbClusterParameterGroup({
    body2: {
      sourceDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupIdentifier: "some example string",
      targetDbClusterParameterGroupDescription: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCopyDbClusterParameterGroupRequest](src/models/action-copy-db-cluster-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyDbClusterParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyDbClusterParameterGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyDbClusterParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyDbClusterSnapshot(request: Operations.CopyDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyDbClusterSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies a snapshot of a DB cluster. To copy a DB cluster snapshot from a shared manual DB cluster snapshot, SourceDBClusterSnapshotIdentifier must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyDbClusterSnapshot({
    body2: {
      sourceDbClusterSnapshotIdentifier: "some example string",
      targetDbClusterSnapshotIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyDbClusterSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyDbClusterSnapshot({
    body2: {
      sourceDbClusterSnapshotIdentifier: "some example string",
      targetDbClusterSnapshotIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCopyDbClusterSnapshotRequest](src/models/action-copy-db-cluster-snapshot-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyDbClusterSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyDbClusterSnapshotError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyDbClusterSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>copyDbParameterGroup(request: Operations.CopyDbParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CopyDbParameterGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copies the specified DB parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.copyDbParameterGroup({
    body2: {
      sourceDbParameterGroupIdentifier: "some example string",
      targetDbParameterGroupIdentifier: "some example string",
      targetDbParameterGroupDescription: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CopyDbParameterGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .copyDbParameterGroup({
    body2: {
      sourceDbParameterGroupIdentifier: "some example string",
      targetDbParameterGroupIdentifier: "some example string",
      targetDbParameterGroupDescription: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCopyDbParameterGroupRequest](src/models/action-copy-db-parameter-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.copyDbParameterGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CopyDbParameterGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.copyDbParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CopyDbParameterGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbSubnetGroup(request: Operations.DeleteDbSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteDbSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a DB subnet group. The specified database subnet group must not be associated with any DB instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteDbSubnetGroup({ body2: { dbSubnetGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteDbSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteDbSubnetGroup({ body2: { dbSubnetGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteDbSubnetGroupRequest](src/models/action-delete-db-subnet-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteDbSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteDbSubnetGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteDbSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteDbSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePropertygraphStatistics(options?: RequestOptions): ApiPromise&lt;DeletePropertygraphStatisticsOutput, Operations.DeletePropertygraphStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes statistics for Gremlin and openCypher (property graph) data. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:DeleteStatistics IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePropertygraphStatistics();
  // TODO: Handle 'response' of type DeletePropertygraphStatisticsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePropertygraphStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePropertygraphStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePropertygraphStatisticsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePropertygraphStatistics()`

- **OnSuccess**: <code>[DeletePropertygraphStatisticsOutput](src/models/delete-propertygraph-statistics-output.ts)</code>
- **OnError**: throws <code>[Operations.DeletePropertygraphStatisticsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePropertygraphStatistics().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePropertygraphStatisticsOutput, Operations.DeletePropertygraphStatisticsError&gt;</code>, with `result.value` of type <code>[DeletePropertygraphStatisticsOutput](src/models/delete-propertygraph-statistics-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterParameters(request: Operations.DescribeDbClusterParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDbClusterParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the detailed parameter list for a particular DB cluster parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbClusterParameters({
    body2: { dbClusterParameterGroupName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDbClusterParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDbClusterParameters({ body2: { dbClusterParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterParametersRequest](src/models/action-describe-db-cluster-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbClusterParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDbClusterParametersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDbClusterParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDbClusterParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterSnapshotAttributes(request: Operations.DescribeDbClusterSnapshotAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDbClusterSnapshotAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot. When sharing snapshots with other Amazon accounts, DescribeDBClusterSnapshotAttributes returns the restore attribute and a list of IDs for the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If all is included in the list of values for the restore attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon accounts. To add or remove access for an Amazon account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the ModifyDBClusterSnapshotAttribute API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbClusterSnapshotAttributes({
    body2: { dbClusterSnapshotIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDbClusterSnapshotAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDbClusterSnapshotAttributes({ body2: { dbClusterSnapshotIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbClusterSnapshotAttributesRequest](src/models/action-describe-db-cluster-snapshot-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbClusterSnapshotAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDbClusterSnapshotAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDbClusterSnapshotAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDbClusterSnapshotAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbParameters(request: Operations.DescribeDbParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeDbParametersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the detailed parameter list for a particular DB parameter group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeDbParameters({ body2: { dbParameterGroupName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeDbParametersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeDbParameters({ body2: { dbParameterGroupName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeDbParametersRequest](src/models/action-describe-db-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeDbParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeDbParametersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeDbParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeDbParametersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEngineDefaultClusterParameters(request: Operations.DescribeEngineDefaultClusterParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the default engine and system parameter information for the cluster database engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEngineDefaultClusterParameters({
    body2: { dbParameterGroupFamily: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEngineDefaultClusterParameters({ body2: { dbParameterGroupFamily: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEngineDefaultClusterParametersRequest](src/models/action-describe-engine-default-cluster-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEngineDefaultClusterParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEngineDefaultClusterParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEngineDefaultParameters(request: Operations.DescribeEngineDefaultParametersRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the default engine and system parameter information for the specified database engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEngineDefaultParameters({
    body2: { dbParameterGroupFamily: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEngineDefaultParameters({ body2: { dbParameterGroupFamily: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEngineDefaultParametersRequest](src/models/action-describe-engine-default-parameters-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEngineDefaultParameters(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEngineDefaultParameters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventCategories(request: Operations.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays a list of categories for all event source types, or, if specified, for a specified source type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEventCategories({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeEventCategories({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventCategoriesRequest](src/models/action-describe-event-categories-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEventCategories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEventCategories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrderableDbInstanceOptions(request: Operations.DescribeOrderableDbInstanceOptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of orderable DB instance options for the specified engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeOrderableDbInstanceOptions({ body2: { engine: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeOrderableDbInstanceOptions({ body2: { engine: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeOrderableDbInstanceOptionsRequest](src/models/action-describe-orderable-db-instance-options-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeOrderableDbInstanceOptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeOrderableDbInstanceOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeValidDbInstanceModifications(request: Operations.DescribeValidDbInstanceModificationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeValidDbInstanceModificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can call DescribeValidDBInstanceModifications to learn what modifications you can make to your DB instance. You can use this information when you call ModifyDBInstance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeValidDbInstanceModifications({
    body2: { dbInstanceIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeValidDbInstanceModificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeValidDbInstanceModifications({ body2: { dbInstanceIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeValidDbInstanceModificationsRequest](src/models/action-describe-valid-db-instance-modifications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeValidDbInstanceModifications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeValidDbInstanceModificationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeValidDbInstanceModifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeValidDbInstanceModificationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeFastReset(request?: Operations.ExecuteFastResetRequest, options?: RequestOptions): ApiPromise&lt;ExecuteFastResetOutput, Operations.ExecuteFastResetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The fast reset REST API lets you reset a Neptune graph quicky and easily, removing all of its data. Neptune fast reset is a two-step process. First you call ExecuteFastReset with action set to initiateDatabaseReset. This returns a UUID token which you then include when calling ExecuteFastReset again with action set to performDatabaseReset. See Empty an Amazon Neptune DB cluster using the fast reset API. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:ResetDatabase IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.executeFastReset();
  // TODO: Handle 'response' of type ExecuteFastResetOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ExecuteFastResetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.executeFastReset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteFastResetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SystemRequest](src/models/system-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.executeFastReset(request)`

- **OnSuccess**: <code>[ExecuteFastResetOutput](src/models/execute-fast-reset-output.ts)</code>
- **OnError**: throws <code>[Operations.ExecuteFastResetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.executeFastReset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteFastResetOutput, Operations.ExecuteFastResetError&gt;</code>, with `result.value` of type <code>[ExecuteFastResetOutput](src/models/execute-fast-reset-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>failoverDbCluster(request: Operations.FailoverDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.FailoverDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Forces a failover for a DB cluster. A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer). Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.failoverDbCluster({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.FailoverDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.failoverDbCluster({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionFailoverDbClusterRequest](src/models/action-failover-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.failoverDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.FailoverDbClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.failoverDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.FailoverDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>failoverGlobalCluster(request: Operations.FailoverGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.FailoverGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates the failover process for a Neptune global database. A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database. This action applies only to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.failoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.FailoverGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .failoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionFailoverGlobalClusterRequest](src/models/action-failover-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.failoverGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.FailoverGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.failoverGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.FailoverGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGraphSummary(request: Operations.GetGraphSummaryRequest, options?: RequestOptions): ApiPromise&lt;GetGraphSummaryOutput, Operations.GetGraphSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a graph summary for a property graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getGraphSummary({ graphIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetGraphSummaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetGraphSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getGraphSummary({ graphIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGraphSummaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mode?</code> | <code>[Mode](src/models/mode.ts)</code> | The summary mode can take one of two values: basic (the default), and detailed. |
| <code>graphIdentifier</code> | <code>string</code> | The unique identifier of the Neptune Analytics graph. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getGraphSummary(request)`

- **OnSuccess**: <code>[GetGraphSummaryOutput](src/models/get-graph-summary-output.ts)</code>
- **OnError**: throws <code>[Operations.GetGraphSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getGraphSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGraphSummaryOutput, Operations.GetGraphSummaryError&gt;</code>, with `result.value` of type <code>[GetGraphSummaryOutput](src/models/get-graph-summary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPropertygraphSummary(request?: Operations.GetPropertygraphSummaryRequest, options?: RequestOptions): ApiPromise&lt;GetPropertygraphSummaryOutput, Operations.GetPropertygraphSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a graph summary for a property graph. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetGraphSummary IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPropertygraphSummary();
  // TODO: Handle 'response' of type GetPropertygraphSummaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPropertygraphSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getPropertygraphSummary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPropertygraphSummaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mode?</code> | <code>[ModeVariantVcfqqe](src/models/mode-variant-vcfqqe.ts)</code> | Mode can take one of two values: BASIC (the default), and DETAILED. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPropertygraphSummary(request)`

- **OnSuccess**: <code>[GetPropertygraphSummaryOutput](src/models/get-propertygraph-summary-output.ts)</code>
- **OnError**: throws <code>[Operations.GetPropertygraphSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPropertygraphSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPropertygraphSummaryOutput, Operations.GetPropertygraphSummaryError&gt;</code>, with `result.value` of type <code>[GetPropertygraphSummaryOutput](src/models/get-propertygraph-summary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRdfGraphSummary(request?: Operations.GetRdfGraphSummaryRequest, options?: RequestOptions): ApiPromise&lt;GetRdfGraphSummaryOutput, Operations.GetRdfGraphSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a graph summary for an RDF graph. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetGraphSummary IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRdfGraphSummary();
  // TODO: Handle 'response' of type GetRdfGraphSummaryOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRdfGraphSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getRdfGraphSummary().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRdfGraphSummaryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mode?</code> | <code>[ModeVariantVcfqqe](src/models/mode-variant-vcfqqe.ts)</code> | Mode can take one of two values: BASIC (the default), and DETAILED. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRdfGraphSummary(request)`

- **OnSuccess**: <code>[GetRdfGraphSummaryOutput](src/models/get-rdf-graph-summary-output.ts)</code>
- **OnError**: throws <code>[Operations.GetRdfGraphSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRdfGraphSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRdfGraphSummaryOutput, Operations.GetRdfGraphSummaryError&gt;</code>, with `result.value` of type <code>[GetRdfGraphSummaryOutput](src/models/get-rdf-graph-summary-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbClusterSnapshotAttribute(request: Operations.ModifyDbClusterSnapshotAttributeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyDbClusterSnapshotAttributeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot. To share a manual DB cluster snapshot with other Amazon accounts, specify restore as the AttributeName and use the ValuesToAdd parameter to add a list of IDs of the Amazon accounts that are authorized to restore the manual DB cluster snapshot. Use the value all to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon accounts. Do not add the all value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts. If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon account IDs for the ValuesToAdd parameter. You can't use all as a value for that parameter in this case. To view which Amazon accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot public or private, use the DescribeDBClusterSnapshotAttributes API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyDbClusterSnapshotAttribute({
    body2: { dbClusterSnapshotIdentifier: "some example string", attributeName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyDbClusterSnapshotAttributeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyDbClusterSnapshotAttribute({
    body2: { dbClusterSnapshotIdentifier: "some example string", attributeName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbClusterSnapshotAttributeRequest](src/models/action-modify-db-cluster-snapshot-attribute-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyDbClusterSnapshotAttribute(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyDbClusterSnapshotAttributeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyDbClusterSnapshotAttribute(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyDbClusterSnapshotAttributeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbSubnetGroup(request: Operations.ModifyDbSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyDbSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyDbSubnetGroup({
    body2: { dbSubnetGroupName: "some example string", subnetIds: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyDbSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyDbSubnetGroup({
    body2: { dbSubnetGroupName: "some example string", subnetIds: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyDbSubnetGroupRequest](src/models/action-modify-db-subnet-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyDbSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyDbSubnetGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyDbSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyDbSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>promoteReadReplicaDbCluster(request: Operations.PromoteReadReplicaDbClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PromoteReadReplicaDbClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Not supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.promoteReadReplicaDbCluster({
    body2: { dbClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PromoteReadReplicaDbClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .promoteReadReplicaDbCluster({ body2: { dbClusterIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPromoteReadReplicaDbClusterRequest](src/models/action-promote-read-replica-db-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.promoteReadReplicaDbCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PromoteReadReplicaDbClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.promoteReadReplicaDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PromoteReadReplicaDbClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootDbInstance(request: Operations.RebootDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootDbInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect. Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootDbInstance({ body2: { dbInstanceIdentifier: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootDbInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootDbInstance({ body2: { dbInstanceIdentifier: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRebootDbInstanceRequest](src/models/action-reboot-db-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootDbInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootDbInstanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootDbInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeFromGlobalCluster(request: Operations.RemoveFromGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveFromGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from the primary cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeFromGlobalCluster({
    body2: { globalClusterIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveFromGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeFromGlobalCluster({
    body2: { globalClusterIdentifier: "some example string", dbClusterIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveFromGlobalClusterRequest](src/models/action-remove-from-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeFromGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveFromGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeFromGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveFromGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeSourceIdentifierFromSubscription(request: Operations.RemoveSourceIdentifierFromSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveSourceIdentifierFromSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a source identifier from an existing event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeSourceIdentifierFromSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveSourceIdentifierFromSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeSourceIdentifierFromSubscription({
    body2: { subscriptionName: "some example string", sourceIdentifier: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveSourceIdentifierFromSubscriptionRequest](src/models/action-remove-source-identifier-from-subscription-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeSourceIdentifierFromSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveSourceIdentifierFromSubscriptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeSourceIdentifierFromSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveSourceIdentifierFromSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTagsFromResource(request: Operations.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveTagsFromResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes metadata tags from an Amazon Neptune resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeTagsFromResource({
    body2: { resourceName: "some example string", tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveTagsFromResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeTagsFromResource({
    body2: { resourceName: "some example string", tagKeys: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveTagsFromResourceRequest](src/models/action-remove-tags-from-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeTagsFromResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveTagsFromResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeTagsFromResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveTagsFromResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startGraph(request: Operations.StartGraphRequest, options?: RequestOptions): ApiPromise&lt;StartGraphOutput, Operations.StartGraphError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specific graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startGraph({ graphIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartGraphOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartGraphError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.startGraph({ graphIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartGraphOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>graphIdentifier</code> | <code>string</code> | The unique identifier of the Neptune Analytics graph. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startGraph(request)`

- **OnSuccess**: <code>[StartGraphOutput](src/models/start-graph-output.ts)</code>
- **OnError**: throws <code>[Operations.StartGraphError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startGraph(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartGraphOutput, Operations.StartGraphError&gt;</code>, with `result.value` of type <code>[StartGraphOutput](src/models/start-graph-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopGraph(request: Operations.StopGraphRequest, options?: RequestOptions): ApiPromise&lt;StopGraphOutput, Operations.StopGraphError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the specific graph.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopGraph({ graphIdentifier: "some example string" });
  // TODO: Handle 'response' of type StopGraphOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopGraphError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.stopGraph({ graphIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopGraphOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>graphIdentifier</code> | <code>string</code> | The unique identifier of the Neptune Analytics graph. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopGraph(request)`

- **OnSuccess**: <code>[StopGraphOutput](src/models/stop-graph-output.ts)</code>
- **OnError**: throws <code>[Operations.StopGraphError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopGraph(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopGraphOutput, Operations.StopGraphError&gt;</code>, with `result.value` of type <code>[StopGraphOutput](src/models/stop-graph-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>switchoverGlobalCluster(request: Operations.SwitchoverGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SwitchoverGlobalClusterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Switches over the specified secondary DB cluster to be the new primary DB cluster in the global database cluster. Switchover operations were previously called "managed planned failovers." Promotes the specified secondary cluster to assume full read/write capabilities and demotes the current primary cluster to a secondary (read-only) cluster, maintaining the original replication topology. All secondary clusters are synchronized with the primary at the beginning of the process so the new primary continues operations for the global database without losing any data. Your database is unavailable for a short time while the primary and selected secondary clusters are assuming their new roles. This operation is intended for controlled environments, for operations such as "regional rotation" or to fall back to the original primary after a global database failover.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.switchoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SwitchoverGlobalClusterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .switchoverGlobalCluster({
    body2: {
      globalClusterIdentifier: "some example string",
      targetDbClusterIdentifier: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSwitchoverGlobalClusterRequest](src/models/action-switchover-global-cluster-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.switchoverGlobalCluster(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SwitchoverGlobalClusterError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.switchoverGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SwitchoverGlobalClusterError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of the resource for which tags need to be added. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of the resource whose tag needs to be removed. |
| <code>tagKeys</code> | <code>string[]</code> | Tag keys for the tags to be removed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Storage

> Source: [Storage](src/resources/storage.ts)

<details>
<summary><code>getIndexRebuildStatus(request: Storage.GetIndexRebuildStatusRequest, options?: RequestOptions): ApiPromise&lt;GetIndexRebuildStatusOutput, Storage.GetIndexRebuildStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of an index rebuild operation. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetIndexRebuildStatus IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storage.getIndexRebuildStatus({ rebuildId: "some example string" });
  // TODO: Handle 'response' of type GetIndexRebuildStatusOutput
} catch (err) {
  // TODO: Handle 'err' of type Storage.GetIndexRebuildStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storage.getIndexRebuildStatus({ rebuildId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIndexRebuildStatusOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>rebuildId</code> | <code>string</code> | The unique identifier of the index rebuild job returned by the StartIndexRebuild operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storage.getIndexRebuildStatus(request)`

- **OnSuccess**: <code>[GetIndexRebuildStatusOutput](src/models/get-index-rebuild-status-output.ts)</code>
- **OnError**: throws <code>[Storage.GetIndexRebuildStatusError](src/resources/storage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storage.getIndexRebuildStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIndexRebuildStatusOutput, Storage.GetIndexRebuildStatusError&gt;</code>, with `result.value` of type <code>[GetIndexRebuildStatusOutput](src/models/get-index-rebuild-status-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStorageInfo(options?: RequestOptions): ApiPromise&lt;GetStorageOutput, Storage.GetStorageInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves storage information for the Neptune database instance, including approximate total storage used and per-category size and entry counts. Storage categories include: Quad indexes - the indexes that store graph data, for both RDF (SPARQL) and Property Graph (Gremlin/openCypher) models. Dictionaries - the term dictionaries, including total dictionary storage and the portion used by blob (large value) entries. Undo logs - the undo logs, reported as a total size and the number of entries in the undo log list. Streams - the change-log streams. Schema - the schema. DFE statistics - the DFE engine statistics. System metadata - internal system metadata. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:GetStorageInfo IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storage.getStorageInfo();
  // TODO: Handle 'response' of type GetStorageOutput
} catch (err) {
  // TODO: Handle 'err' of type Storage.GetStorageInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storage.getStorageInfo().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetStorageOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storage.getStorageInfo()`

- **OnSuccess**: <code>[GetStorageOutput](src/models/get-storage-output.ts)</code>
- **OnError**: throws <code>[Storage.GetStorageInfoError](src/resources/storage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storage.getStorageInfo().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetStorageOutput, Storage.GetStorageInfoError&gt;</code>, with `result.value` of type <code>[GetStorageOutput](src/models/get-storage-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIndexRebuilds(options?: RequestOptions): ApiPromise&lt;ListIndexRebuildsOutput, Storage.ListIndexRebuildsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of all index rebuild operation identifiers. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:ListIndexRebuilds IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storage.listIndexRebuilds();
  // TODO: Handle 'response' of type ListIndexRebuildsOutput
} catch (err) {
  // TODO: Handle 'err' of type Storage.ListIndexRebuildsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storage.listIndexRebuilds().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIndexRebuildsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storage.listIndexRebuilds()`

- **OnSuccess**: <code>[ListIndexRebuildsOutput](src/models/list-index-rebuilds-output.ts)</code>
- **OnError**: throws <code>[Storage.ListIndexRebuildsError](src/resources/storage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storage.listIndexRebuilds().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIndexRebuildsOutput, Storage.ListIndexRebuildsError&gt;</code>, with `result.value` of type <code>[ListIndexRebuildsOutput](src/models/list-index-rebuilds-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startIndexRebuild(request?: Storage.StartIndexRebuildRequest, options?: RequestOptions): ApiPromise&lt;StartIndexRebuildOutput, Storage.StartIndexRebuildError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates an index rebuild operation to optimize storage and improve query performance. The rebuild operation reorganizes index to reclaim space and improve efficiency. When invoking this operation in a Neptune cluster that has IAM authentication enabled, the IAM user or role making the request must have a policy attached that allows the neptune-db:StartIndexRebuild IAM action in that cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.storage.startIndexRebuild();
  // TODO: Handle 'response' of type StartIndexRebuildOutput
} catch (err) {
  // TODO: Handle 'err' of type Storage.StartIndexRebuildError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.storage.startIndexRebuild().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartIndexRebuildOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scope?</code> | <code>[ScopeStartIndexRebuild](src/models/scope-start-index-rebuild.ts)</code> | Specifies the scope of the rebuild operation. Possible values are: ALL - Rebuild all (quads and dictionaries). This is the default if not specified. QUADS - Rebuild only the quad indexes. DICTIONARIES - Rebuild only the dictionaries. |
| <code>concurrency?</code> | <code>number</code> | The number of concurrent indexes to rebuild in parallel. If not specified, defaults to 1. Valid values are between 1 and the number of vCPUs available on the writer instance. If the value exceeds the available vCPUs, it is capped at the maximum instead of returning an InvalidParameterException. The effective (capped) value is returned in the response. Higher concurrency can shorten the overall rebuild, but also increases CPU and I/O load during the operation. |
| <code>writeBufferSize?</code> | <code>[WriteBufferSizeStartIndexRebuild](src/models/write-buffer-size-start-index-rebuild.ts)</code> | Controls the buffer size used for tracking concurrent write operations during the index rebuild. If your database has high write traffic during the rebuild, a larger buffer prevents the operation from failing due to buffer overflow. Possible values are: LOW - Suitable for databases with light to moderate write activity. This is the default. MEDIUM - Recommended for databases with sustained write traffic or bulk loading. HIGH - Use when rebuilding indexes during heavy write workloads or continuous bulk data ingestion. If your rebuild fails and you are actively writing data to the database, retr |
| <code>body?</code> | <code>[StorageIndexesRebuildsRequest](src/models/storage-indexes-rebuilds-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.storage.startIndexRebuild(request)`

- **OnSuccess**: <code>[StartIndexRebuildOutput](src/models/start-index-rebuild-output.ts)</code>
- **OnError**: throws <code>[Storage.StartIndexRebuildError](src/resources/storage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.storage.startIndexRebuild(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartIndexRebuildOutput, Storage.StartIndexRebuildError&gt;</code>, with `result.value` of type <code>[StartIndexRebuildOutput](src/models/start-index-rebuild-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNeptuneError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

