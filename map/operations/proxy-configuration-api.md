<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProxyConfigurationApi — operations

Accessor: `client.proxyConfigurationApi` · Source: `src/resources/proxy-configuration-api.ts` · 5 operations · Request and error types: namespace `ProxyConfigurationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProxyConfiguration

- **Signature**: `createProxyConfiguration(request: ProxyConfigurationApi.CreateProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyConfigurationApi.CreateProxyConfigurationError>`
- **Wire**: `POST /#CreateProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyConfigurationApi.CreateProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyConfigurationApi.CreateProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallProxyConfigurationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallProxyConfigurationApi` | `xAmzTargetAwsNetworkFirewallProxyConfigurationApiSchema` | `src/models/xamz-target-aws-network-firewall-proxy-configuration-api.ts` |

### deleteProxyConfiguration

- **Signature**: `deleteProxyConfiguration(request: ProxyConfigurationApi.DeleteProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyConfigurationApi.DeleteProxyConfigurationError>`
- **Wire**: `POST /#DeleteProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyConfigurationApi.DeleteProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyConfigurationApi.DeleteProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProxyConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProxyConfiguration` | `xAmzTargetDeleteProxyConfigurationSchema` | `src/models/xamz-target-delete-proxy-configuration.ts` |

### describeProxyConfiguration

- **Signature**: `describeProxyConfiguration(request: ProxyConfigurationApi.DescribeProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyConfigurationApi.DescribeProxyConfigurationError>`
- **Wire**: `POST /#DescribeProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyConfigurationApi.DescribeProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyConfigurationApi.DescribeProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeProxyConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeProxyConfiguration` | `xAmzTargetDescribeProxyConfigurationSchema` | `src/models/xamz-target-describe-proxy-configuration.ts` |

### listProxyConfigurations

- **Signature**: `listProxyConfigurations(request: ProxyConfigurationApi.ListProxyConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyConfigurationApi.ListProxyConfigurationsError>`
- **Wire**: `POST /#ListProxyConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyConfigurationApi.ListProxyConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyConfigurationApi.ListProxyConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProxyConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProxyConfigurations` | `xAmzTargetListProxyConfigurationsSchema` | `src/models/xamz-target-list-proxy-configurations.ts` |

### updateProxyConfiguration

- **Signature**: `updateProxyConfiguration(request: ProxyConfigurationApi.UpdateProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyConfigurationApi.UpdateProxyConfigurationError>`
- **Wire**: `POST /#UpdateProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyConfigurationApi.UpdateProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyConfigurationApi.UpdateProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxyConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxyConfiguration` | `xAmzTargetUpdateProxyConfigurationSchema` | `src/models/xamz-target-update-proxy-configuration.ts` |

