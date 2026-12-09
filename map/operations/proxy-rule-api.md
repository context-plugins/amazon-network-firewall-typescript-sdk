<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProxyRuleApi — operations

Accessor: `client.proxyRuleApi` · Source: `src/resources/proxy-rule-api.ts` · 4 operations · Request and error types: namespace `ProxyRuleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProxyRules

- **Signature**: `createProxyRules(request: ProxyRuleApi.CreateProxyRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleApi.CreateProxyRulesError>`
- **Wire**: `POST /#CreateProxyRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleApi.CreateProxyRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleApi.CreateProxyRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallProxyRuleApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallProxyRuleApi` | `xAmzTargetAwsNetworkFirewallProxyRuleApiSchema` | `src/models/xamz-target-aws-network-firewall-proxy-rule-api.ts` |

### deleteProxyRules

- **Signature**: `deleteProxyRules(request: ProxyRuleApi.DeleteProxyRulesRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleApi.DeleteProxyRulesError>`
- **Wire**: `POST /#DeleteProxyRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleApi.DeleteProxyRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleApi.DeleteProxyRulesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProxyRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProxyRules` | `xAmzTargetDeleteProxyRulesSchema` | `src/models/xamz-target-delete-proxy-rules.ts` |

### describeProxyRule

- **Signature**: `describeProxyRule(request: ProxyRuleApi.DescribeProxyRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleApi.DescribeProxyRuleError>`
- **Wire**: `POST /#DescribeProxyRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleApi.DescribeProxyRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleApi.DescribeProxyRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeProxyRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeProxyRule` | `xAmzTargetDescribeProxyRuleSchema` | `src/models/xamz-target-describe-proxy-rule.ts` |

### updateProxyRule

- **Signature**: `updateProxyRule(request: ProxyRuleApi.UpdateProxyRuleRequestParams, options?: RequestOptions): ApiPromise<undefined, ProxyRuleApi.UpdateProxyRuleError>`
- **Wire**: `POST /#UpdateProxyRule`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ProxyRuleApi.UpdateProxyRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProxyRuleApi.UpdateProxyRuleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxyRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxyRule` | `xAmzTargetUpdateProxyRuleSchema` | `src/models/xamz-target-update-proxy-rule.ts` |

