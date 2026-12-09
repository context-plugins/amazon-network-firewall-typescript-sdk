<!-- Generated file — do not edit; regenerated with the SDK. -->

# FirewallPolicyV2Api — operations

Accessor: `client.firewallPolicyV2Api` · Source: `src/resources/firewall-policy-v2-api.ts` · 4 operations · Request and error types: namespace `FirewallPolicyV2Api`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFirewallPolicyV2

- **Signature**: `createFirewallPolicyV2(request: FirewallPolicyV2Api.CreateFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise<undefined, FirewallPolicyV2Api.CreateFirewallPolicyV2Error>`
- **Wire**: `POST /#CreateFirewallPolicyV2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `FirewallPolicyV2Api.CreateFirewallPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FirewallPolicyV2Api.CreateFirewallPolicyV2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api` | `xAmzTargetAwsNetworkFirewallFirewallPolicyV2ApiSchema` | `src/models/xamz-target-aws-network-firewall-firewall-policy-v2-api.ts` |

### deleteFirewallPolicyV2

- **Signature**: `deleteFirewallPolicyV2(request: FirewallPolicyV2Api.DeleteFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise<undefined, FirewallPolicyV2Api.DeleteFirewallPolicyV2Error>`
- **Wire**: `POST /#DeleteFirewallPolicyV2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `FirewallPolicyV2Api.DeleteFirewallPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FirewallPolicyV2Api.DeleteFirewallPolicyV2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFirewallPolicyV2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFirewallPolicyV2` | `xAmzTargetDeleteFirewallPolicyV2Schema` | `src/models/xamz-target-delete-firewall-policy-v2.ts` |

### describeFirewallPolicyV2

- **Signature**: `describeFirewallPolicyV2(request: FirewallPolicyV2Api.DescribeFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise<undefined, FirewallPolicyV2Api.DescribeFirewallPolicyV2Error>`
- **Wire**: `POST /#DescribeFirewallPolicyV2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `FirewallPolicyV2Api.DescribeFirewallPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FirewallPolicyV2Api.DescribeFirewallPolicyV2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFirewallPolicyV2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFirewallPolicyV2` | `xAmzTargetDescribeFirewallPolicyV2Schema` | `src/models/xamz-target-describe-firewall-policy-v2.ts` |

### updateFirewallPolicyV2

- **Signature**: `updateFirewallPolicyV2(request: FirewallPolicyV2Api.UpdateFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise<undefined, FirewallPolicyV2Api.UpdateFirewallPolicyV2Error>`
- **Wire**: `POST /#UpdateFirewallPolicyV2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `FirewallPolicyV2Api.UpdateFirewallPolicyV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FirewallPolicyV2Api.UpdateFirewallPolicyV2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallPolicyV2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallPolicyV2` | `xAmzTargetUpdateFirewallPolicyV2Schema` | `src/models/xamz-target-update-firewall-policy-v2.ts` |

