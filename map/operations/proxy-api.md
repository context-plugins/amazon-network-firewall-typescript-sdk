<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProxyApi — operations

Accessor: `client.proxyApi` · Source: `src/resources/proxy-api.ts` · 5 operations · Request and error types: namespace `ProxyApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProxy

- **Signature**: `createProxy(request: ProxyApi.CreateProxyRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyApi.CreateProxyError>`
- **Wire**: `POST /#CreateProxy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyApi.CreateProxyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyApi.CreateProxyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallProxyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallProxyApi` | `xAmzTargetAwsNetworkFirewallProxyApiSchema` | `src/models/xamz-target-aws-network-firewall-proxy-api.ts` |

### deleteProxy

- **Signature**: `deleteProxy(request: ProxyApi.DeleteProxyRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyApi.DeleteProxyError>`
- **Wire**: `POST /#DeleteProxy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyApi.DeleteProxyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyApi.DeleteProxyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProxy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProxy` | `xAmzTargetDeleteProxySchema` | `src/models/xamz-target-delete-proxy.ts` |

### describeProxy

- **Signature**: `describeProxy(request: ProxyApi.DescribeProxyRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyApi.DescribeProxyError>`
- **Wire**: `POST /#DescribeProxy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyApi.DescribeProxyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyApi.DescribeProxyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeProxy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeProxy` | `xAmzTargetDescribeProxySchema` | `src/models/xamz-target-describe-proxy.ts` |

### listProxies

- **Signature**: `listProxies(request: ProxyApi.ListProxiesRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyApi.ListProxiesError>`
- **Wire**: `POST /#ListProxies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyApi.ListProxiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyApi.ListProxiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProxies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProxies` | `xAmzTargetListProxiesSchema` | `src/models/xamz-target-list-proxies.ts` |

### updateProxy

- **Signature**: `updateProxy(request: ProxyApi.UpdateProxyRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyApi.UpdateProxyError>`
- **Wire**: `POST /#UpdateProxy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyApi.UpdateProxyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyApi.UpdateProxyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxy` | `xAmzTargetUpdateProxySchema` | `src/models/xamz-target-update-proxy.ts` |

