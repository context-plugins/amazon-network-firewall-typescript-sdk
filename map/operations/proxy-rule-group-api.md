<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProxyRuleGroupApi — operations

Accessor: `client.proxyRuleGroupApi` · Source: `src/resources/proxy-rule-group-api.ts` · 4 operations · Request and error types: namespace `ProxyRuleGroupApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProxyRuleGroup

- **Signature**: `createProxyRuleGroup(request: ProxyRuleGroupApi.CreateProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleGroupApi.CreateProxyRuleGroupError>`
- **Wire**: `POST /#CreateProxyRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleGroupApi.CreateProxyRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleGroupApi.CreateProxyRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallProxyRuleGroupApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallProxyRuleGroupApi` | `xAmzTargetAwsNetworkFirewallProxyRuleGroupApiSchema` | `src/models/xamz-target-aws-network-firewall-proxy-rule-group-api.ts` |

### deleteProxyRuleGroup

- **Signature**: `deleteProxyRuleGroup(request: ProxyRuleGroupApi.DeleteProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleGroupApi.DeleteProxyRuleGroupError>`
- **Wire**: `POST /#DeleteProxyRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleGroupApi.DeleteProxyRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleGroupApi.DeleteProxyRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProxyRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProxyRuleGroup` | `xAmzTargetDeleteProxyRuleGroupSchema` | `src/models/xamz-target-delete-proxy-rule-group.ts` |

### describeProxyRuleGroup

- **Signature**: `describeProxyRuleGroup(request: ProxyRuleGroupApi.DescribeProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleGroupApi.DescribeProxyRuleGroupError>`
- **Wire**: `POST /#DescribeProxyRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleGroupApi.DescribeProxyRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleGroupApi.DescribeProxyRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeProxyRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeProxyRuleGroup` | `xAmzTargetDescribeProxyRuleGroupSchema` | `src/models/xamz-target-describe-proxy-rule-group.ts` |

### listProxyRuleGroups

- **Signature**: `listProxyRuleGroups(request: ProxyRuleGroupApi.ListProxyRuleGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleGroupApi.ListProxyRuleGroupsError>`
- **Wire**: `POST /#ListProxyRuleGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleGroupApi.ListProxyRuleGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleGroupApi.ListProxyRuleGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProxyRuleGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProxyRuleGroups` | `xAmzTargetListProxyRuleGroupsSchema` | `src/models/xamz-target-list-proxy-rule-groups.ts` |

