<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsNetworkFirewall — operations

Accessor: `client.awsNetworkFirewall` · Source: `src/resources/aws-network-firewall.ts` · 36 operations · Request and error types: namespace `AwsNetworkFirewall`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateFirewallPolicy

- **Signature**: `associateFirewallPolicy(request: AwsNetworkFirewall.AssociateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.AssociateFirewallPolicyError>`
- **Wire**: `POST /#AssociateFirewallPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.AssociateFirewallPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.AssociateFirewallPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### associateSubnets

- **Signature**: `associateSubnets(request: AwsNetworkFirewall.AssociateSubnetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.AssociateSubnetsError>`
- **Wire**: `POST /#AssociateSubnets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.AssociateSubnetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.AssociateSubnetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAssociateSubnets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAssociateSubnets` | `xAmzTargetAssociateSubnetsSchema` | `src/models/xamz-target-associate-subnets.ts` |

### createFirewall

- **Signature**: `createFirewall(request: AwsNetworkFirewall.CreateFirewallRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.CreateFirewallError>`
- **Wire**: `POST /#CreateFirewall`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.CreateFirewallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.CreateFirewallRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFirewall` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFirewall` | `xAmzTargetCreateFirewallSchema` | `src/models/xamz-target-create-firewall.ts` |

### createFirewallPolicy

- **Signature**: `createFirewallPolicy(request: AwsNetworkFirewall.CreateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.CreateFirewallPolicyError>`
- **Wire**: `POST /#CreateFirewallPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.CreateFirewallPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.CreateFirewallPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFirewallPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFirewallPolicy` | `xAmzTargetCreateFirewallPolicySchema` | `src/models/xamz-target-create-firewall-policy.ts` |

### createRuleGroup

- **Signature**: `createRuleGroup(request: AwsNetworkFirewall.CreateRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.CreateRuleGroupError>`
- **Wire**: `POST /#CreateRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.CreateRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.CreateRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateRuleGroup` | `xAmzTargetCreateRuleGroupSchema` | `src/models/xamz-target-create-rule-group.ts` |

### createTlsInspectionConfiguration

- **Signature**: `createTlsInspectionConfiguration(request: AwsNetworkFirewall.CreateTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.CreateTlsInspectionConfigurationError>`
- **Wire**: `POST /#CreateTLSInspectionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.CreateTlsInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.CreateTlsInspectionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateTlsInspectionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateTlsInspectionConfiguration` | `xAmzTargetCreateTlsInspectionConfigurationSchema` | `src/models/xamz-target-create-tls-inspection-configuration.ts` |

### deleteFirewall

- **Signature**: `deleteFirewall(request: AwsNetworkFirewall.DeleteFirewallRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DeleteFirewallError>`
- **Wire**: `POST /#DeleteFirewall`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DeleteFirewallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DeleteFirewallRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFirewall` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFirewall` | `xAmzTargetDeleteFirewallSchema` | `src/models/xamz-target-delete-firewall.ts` |

### deleteFirewallPolicy

- **Signature**: `deleteFirewallPolicy(request: AwsNetworkFirewall.DeleteFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DeleteFirewallPolicyError>`
- **Wire**: `POST /#DeleteFirewallPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DeleteFirewallPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DeleteFirewallPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFirewallPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFirewallPolicy` | `xAmzTargetDeleteFirewallPolicySchema` | `src/models/xamz-target-delete-firewall-policy.ts` |

### deleteResourcePolicy

- **Signature**: `deleteResourcePolicy(request: AwsNetworkFirewall.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DeleteResourcePolicyError>`
- **Wire**: `POST /#DeleteResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DeleteResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DeleteResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteResourcePolicy` | `xAmzTargetDeleteResourcePolicySchema` | `src/models/xamz-target-delete-resource-policy.ts` |

### deleteRuleGroup

- **Signature**: `deleteRuleGroup(request: AwsNetworkFirewall.DeleteRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DeleteRuleGroupError>`
- **Wire**: `POST /#DeleteRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DeleteRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DeleteRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRuleGroup` | `xAmzTargetDeleteRuleGroupSchema` | `src/models/xamz-target-delete-rule-group.ts` |

### deleteTlsInspectionConfiguration

- **Signature**: `deleteTlsInspectionConfiguration(request: AwsNetworkFirewall.DeleteTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DeleteTlsInspectionConfigurationError>`
- **Wire**: `POST /#DeleteTLSInspectionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DeleteTlsInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DeleteTlsInspectionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTlsInspectionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTlsInspectionConfiguration` | `xAmzTargetDeleteTlsInspectionConfigurationSchema` | `src/models/xamz-target-delete-tls-inspection-configuration.ts` |

### describeFirewall

- **Signature**: `describeFirewall(request: AwsNetworkFirewall.DescribeFirewallRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeFirewallError>`
- **Wire**: `POST /#DescribeFirewall`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeFirewallError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeFirewallRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFirewall` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFirewall` | `xAmzTargetDescribeFirewallSchema` | `src/models/xamz-target-describe-firewall.ts` |

### describeFirewallPolicy

- **Signature**: `describeFirewallPolicy(request: AwsNetworkFirewall.DescribeFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeFirewallPolicyError>`
- **Wire**: `POST /#DescribeFirewallPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeFirewallPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeFirewallPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFirewallPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFirewallPolicy` | `xAmzTargetDescribeFirewallPolicySchema` | `src/models/xamz-target-describe-firewall-policy.ts` |

### describeLoggingConfiguration

- **Signature**: `describeLoggingConfiguration(request: AwsNetworkFirewall.DescribeLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeLoggingConfigurationError>`
- **Wire**: `POST /#DescribeLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeLoggingConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLoggingConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLoggingConfiguration` | `xAmzTargetDescribeLoggingConfigurationSchema` | `src/models/xamz-target-describe-logging-configuration.ts` |

### describeResourcePolicy

- **Signature**: `describeResourcePolicy(request: AwsNetworkFirewall.DescribeResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeResourcePolicyError>`
- **Wire**: `POST /#DescribeResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeResourcePolicy` | `xAmzTargetDescribeResourcePolicySchema` | `src/models/xamz-target-describe-resource-policy.ts` |

### describeRuleGroup

- **Signature**: `describeRuleGroup(request: AwsNetworkFirewall.DescribeRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeRuleGroupError>`
- **Wire**: `POST /#DescribeRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRuleGroup` | `xAmzTargetDescribeRuleGroupSchema` | `src/models/xamz-target-describe-rule-group.ts` |

### describeRuleGroupMetadata

- **Signature**: `describeRuleGroupMetadata(request: AwsNetworkFirewall.DescribeRuleGroupMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeRuleGroupMetadataError>`
- **Wire**: `POST /#DescribeRuleGroupMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeRuleGroupMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeRuleGroupMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRuleGroupMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRuleGroupMetadata` | `xAmzTargetDescribeRuleGroupMetadataSchema` | `src/models/xamz-target-describe-rule-group-metadata.ts` |

### describeTlsInspectionConfiguration

- **Signature**: `describeTlsInspectionConfiguration(request: AwsNetworkFirewall.DescribeTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DescribeTlsInspectionConfigurationError>`
- **Wire**: `POST /#DescribeTLSInspectionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DescribeTlsInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DescribeTlsInspectionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTlsInspectionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTlsInspectionConfiguration` | `xAmzTargetDescribeTlsInspectionConfigurationSchema` | `src/models/xamz-target-describe-tls-inspection-configuration.ts` |

### disassociateSubnets

- **Signature**: `disassociateSubnets(request: AwsNetworkFirewall.DisassociateSubnetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.DisassociateSubnetsError>`
- **Wire**: `POST /#DisassociateSubnets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.DisassociateSubnetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.DisassociateSubnetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateSubnets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateSubnets` | `xAmzTargetDisassociateSubnetsSchema` | `src/models/xamz-target-disassociate-subnets.ts` |

### listFirewallPolicies

- **Signature**: `listFirewallPolicies(request: AwsNetworkFirewall.ListFirewallPoliciesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.ListFirewallPoliciesError>`
- **Wire**: `POST /#ListFirewallPolicies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.ListFirewallPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.ListFirewallPoliciesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFirewallPolicies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFirewallPolicies` | `xAmzTargetListFirewallPoliciesSchema` | `src/models/xamz-target-list-firewall-policies.ts` |

### listFirewalls

- **Signature**: `listFirewalls(request: AwsNetworkFirewall.ListFirewallsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.ListFirewallsError>`
- **Wire**: `POST /#ListFirewalls`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.ListFirewallsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.ListFirewallsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFirewalls` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFirewalls` | `xAmzTargetListFirewallsSchema` | `src/models/xamz-target-list-firewalls.ts` |

### listRuleGroups

- **Signature**: `listRuleGroups(request: AwsNetworkFirewall.ListRuleGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.ListRuleGroupsError>`
- **Wire**: `POST /#ListRuleGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.ListRuleGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.ListRuleGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRuleGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRuleGroups` | `xAmzTargetListRuleGroupsSchema` | `src/models/xamz-target-list-rule-groups.ts` |

### listTlsInspectionConfigurations

- **Signature**: `listTlsInspectionConfigurations(request: AwsNetworkFirewall.ListTlsInspectionConfigurationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.ListTlsInspectionConfigurationsError>`
- **Wire**: `POST /#ListTLSInspectionConfigurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.ListTlsInspectionConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.ListTlsInspectionConfigurationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTlsInspectionConfigurations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTlsInspectionConfigurations` | `xAmzTargetListTlsInspectionConfigurationsSchema` | `src/models/xamz-target-list-tls-inspection-configurations.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsNetworkFirewall.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### putResourcePolicy

- **Signature**: `putResourcePolicy(request: AwsNetworkFirewall.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.PutResourcePolicyError>`
- **Wire**: `POST /#PutResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.PutResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.PutResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutResourcePolicy` | `xAmzTargetPutResourcePolicySchema` | `src/models/xamz-target-put-resource-policy.ts` |

### tagResource

- **Signature**: `tagResource(request: AwsNetworkFirewall.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: AwsNetworkFirewall.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateFirewallDeleteProtection

- **Signature**: `updateFirewallDeleteProtection(request: AwsNetworkFirewall.UpdateFirewallDeleteProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallDeleteProtectionError>`
- **Wire**: `POST /#UpdateFirewallDeleteProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateFirewallDeleteProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateFirewallDeleteProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallDeleteProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallDeleteProtection` | `xAmzTargetUpdateFirewallDeleteProtectionSchema` | `src/models/xamz-target-update-firewall-delete-protection.ts` |

### updateFirewallDescription

- **Signature**: `updateFirewallDescription(request: AwsNetworkFirewall.UpdateFirewallDescriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallDescriptionError>`
- **Wire**: `POST /#UpdateFirewallDescription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateFirewallDescriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateFirewallDescriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallDescription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallDescription` | `xAmzTargetUpdateFirewallDescriptionSchema` | `src/models/xamz-target-update-firewall-description.ts` |

### updateFirewallEncryptionConfiguration

- **Signature**: `updateFirewallEncryptionConfiguration(request: AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError>`
- **Wire**: `POST /#UpdateFirewallEncryptionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallEncryptionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallEncryptionConfiguration` | `xAmzTargetUpdateFirewallEncryptionConfigurationSchema` | `src/models/xamz-target-update-firewall-encryption-configuration.ts` |

### updateFirewallPolicy

- **Signature**: `updateFirewallPolicy(request: AwsNetworkFirewall.UpdateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallPolicyError>`
- **Wire**: `POST /#UpdateFirewallPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateFirewallPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateFirewallPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallPolicy` | `xAmzTargetUpdateFirewallPolicySchema` | `src/models/xamz-target-update-firewall-policy.ts` |

### updateFirewallPolicyChangeProtection

- **Signature**: `updateFirewallPolicyChangeProtection(request: AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError>`
- **Wire**: `POST /#UpdateFirewallPolicyChangeProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallPolicyChangeProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallPolicyChangeProtection` | `xAmzTargetUpdateFirewallPolicyChangeProtectionSchema` | `src/models/xamz-target-update-firewall-policy-change-protection.ts` |

### updateLoggingConfiguration

- **Signature**: `updateLoggingConfiguration(request: AwsNetworkFirewall.UpdateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateLoggingConfigurationError>`
- **Wire**: `POST /#UpdateLoggingConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateLoggingConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateLoggingConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateLoggingConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateLoggingConfiguration` | `xAmzTargetUpdateLoggingConfigurationSchema` | `src/models/xamz-target-update-logging-configuration.ts` |

### updateRuleGroup

- **Signature**: `updateRuleGroup(request: AwsNetworkFirewall.UpdateRuleGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateRuleGroupError>`
- **Wire**: `POST /#UpdateRuleGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateRuleGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateRuleGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRuleGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRuleGroup` | `xAmzTargetUpdateRuleGroupSchema` | `src/models/xamz-target-update-rule-group.ts` |

### updateSubnetChangeProtection

- **Signature**: `updateSubnetChangeProtection(request: AwsNetworkFirewall.UpdateSubnetChangeProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateSubnetChangeProtectionError>`
- **Wire**: `POST /#UpdateSubnetChangeProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateSubnetChangeProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateSubnetChangeProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSubnetChangeProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSubnetChangeProtection` | `xAmzTargetUpdateSubnetChangeProtectionSchema` | `src/models/xamz-target-update-subnet-change-protection.ts` |

### updateTlsInspectionConfiguration

- **Signature**: `updateTlsInspectionConfiguration(request: AwsNetworkFirewall.UpdateTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsNetworkFirewall.UpdateTlsInspectionConfigurationError>`
- **Wire**: `POST /#UpdateTLSInspectionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `AwsNetworkFirewall.UpdateTlsInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsNetworkFirewall.UpdateTlsInspectionConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTlsInspectionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTlsInspectionConfiguration` | `xAmzTargetUpdateTlsInspectionConfigurationSchema` | `src/models/xamz-target-update-tls-inspection-configuration.ts` |

