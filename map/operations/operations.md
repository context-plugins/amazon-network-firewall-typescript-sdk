<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 20 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAvailabilityZones

- **Signature**: `associateAvailabilityZones(request: Operations.AssociateAvailabilityZonesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AssociateAvailabilityZonesError>`
- **Wire**: `POST /#AssociateAvailabilityZones`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.AssociateAvailabilityZonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateAvailabilityZonesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallOperationsApi` | `xAmzTargetAwsNetworkFirewallOperationsApiSchema` | `src/models/xamz-target-aws-network-firewall-operations-api.ts` |

### attachRuleGroupsToProxyConfiguration

- **Signature**: `attachRuleGroupsToProxyConfiguration(request: Operations.AttachRuleGroupsToProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AttachRuleGroupsToProxyConfigurationError>`
- **Wire**: `POST /#AttachRuleGroupsToProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.AttachRuleGroupsToProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AttachRuleGroupsToProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAttachRuleGroupsToProxyConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAttachRuleGroupsToProxyConfiguration` | `xAmzTargetAttachRuleGroupsToProxyConfigurationSchema` | `src/models/xamz-target-attach-rule-groups-to-proxy-configuration.ts` |

### describeFirewallMetadata

- **Signature**: `describeFirewallMetadata(request: Operations.DescribeFirewallMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeFirewallMetadataError>`
- **Wire**: `POST /#DescribeFirewallMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.DescribeFirewallMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFirewallMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFirewallMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFirewallMetadata` | `xAmzTargetDescribeFirewallMetadataSchema` | `src/models/xamz-target-describe-firewall-metadata.ts` |

### describeFlowOperation

- **Signature**: `describeFlowOperation(request: Operations.DescribeFlowOperationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeFlowOperationError>`
- **Wire**: `POST /#DescribeFlowOperation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.DescribeFlowOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeFlowOperationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFlowOperation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFlowOperation` | `xAmzTargetDescribeFlowOperationSchema` | `src/models/xamz-target-describe-flow-operation.ts` |

### describeRuleGroupSummary

- **Signature**: `describeRuleGroupSummary(request: Operations.DescribeRuleGroupSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeRuleGroupSummaryError>`
- **Wire**: `POST /#DescribeRuleGroupSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.DescribeRuleGroupSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeRuleGroupSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRuleGroupSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRuleGroupSummary` | `xAmzTargetDescribeRuleGroupSummarySchema` | `src/models/xamz-target-describe-rule-group-summary.ts` |

### detachRuleGroupsFromProxyConfiguration

- **Signature**: `detachRuleGroupsFromProxyConfiguration(request: Operations.DetachRuleGroupsFromProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DetachRuleGroupsFromProxyConfigurationError>`
- **Wire**: `POST /#DetachRuleGroupsFromProxyConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.DetachRuleGroupsFromProxyConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DetachRuleGroupsFromProxyConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDetachRuleGroupsFromProxyConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDetachRuleGroupsFromProxyConfiguration` | `xAmzTargetDetachRuleGroupsFromProxyConfigurationSchema` | `src/models/xamz-target-detach-rule-groups-from-proxy-configuration.ts` |

### disassociateAvailabilityZones

- **Signature**: `disassociateAvailabilityZones(request: Operations.DisassociateAvailabilityZonesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DisassociateAvailabilityZonesError>`
- **Wire**: `POST /#DisassociateAvailabilityZones`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.DisassociateAvailabilityZonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateAvailabilityZonesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateAvailabilityZones` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateAvailabilityZones` | `xAmzTargetDisassociateAvailabilityZonesSchema` | `src/models/xamz-target-disassociate-availability-zones.ts` |

### getAnalysisReportResults

- **Signature**: `getAnalysisReportResults(request: Operations.GetAnalysisReportResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAnalysisReportResultsError>`
- **Wire**: `POST /#GetAnalysisReportResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.GetAnalysisReportResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAnalysisReportResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAnalysisReportResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAnalysisReportResults` | `xAmzTargetGetAnalysisReportResultsSchema` | `src/models/xamz-target-get-analysis-report-results.ts` |

### listAnalysisReports

- **Signature**: `listAnalysisReports(request: Operations.ListAnalysisReportsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAnalysisReportsError>`
- **Wire**: `POST /#ListAnalysisReports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.ListAnalysisReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAnalysisReportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAnalysisReports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAnalysisReports` | `xAmzTargetListAnalysisReportsSchema` | `src/models/xamz-target-list-analysis-reports.ts` |

### listFirewallPoliciesV2

- **Signature**: `listFirewallPoliciesV2(request: Operations.ListFirewallPoliciesV2RequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListFirewallPoliciesV2Error>`
- **Wire**: `POST /#ListFirewallPoliciesV2`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.ListFirewallPoliciesV2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFirewallPoliciesV2RequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFirewallPoliciesV2` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFirewallPoliciesV2` | `xAmzTargetListFirewallPoliciesV2Schema` | `src/models/xamz-target-list-firewall-policies-v2.ts` |

### listFlowOperationResults

- **Signature**: `listFlowOperationResults(request: Operations.ListFlowOperationResultsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListFlowOperationResultsError>`
- **Wire**: `POST /#ListFlowOperationResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.ListFlowOperationResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFlowOperationResultsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFlowOperationResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFlowOperationResults` | `xAmzTargetListFlowOperationResultsSchema` | `src/models/xamz-target-list-flow-operation-results.ts` |

### listFlowOperations

- **Signature**: `listFlowOperations(request: Operations.ListFlowOperationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListFlowOperationsError>`
- **Wire**: `POST /#ListFlowOperations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.ListFlowOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListFlowOperationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFlowOperations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFlowOperations` | `xAmzTargetListFlowOperationsSchema` | `src/models/xamz-target-list-flow-operations.ts` |

### startAnalysisReport

- **Signature**: `startAnalysisReport(request: Operations.StartAnalysisReportRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartAnalysisReportError>`
- **Wire**: `POST /#StartAnalysisReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.StartAnalysisReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartAnalysisReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartAnalysisReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartAnalysisReport` | `xAmzTargetStartAnalysisReportSchema` | `src/models/xamz-target-start-analysis-report.ts` |

### startFlowCapture

- **Signature**: `startFlowCapture(request: Operations.StartFlowCaptureRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartFlowCaptureError>`
- **Wire**: `POST /#StartFlowCapture`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.StartFlowCaptureError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartFlowCaptureRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartFlowCapture` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartFlowCapture` | `xAmzTargetStartFlowCaptureSchema` | `src/models/xamz-target-start-flow-capture.ts` |

### startFlowFlush

- **Signature**: `startFlowFlush(request: Operations.StartFlowFlushRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartFlowFlushError>`
- **Wire**: `POST /#StartFlowFlush`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.StartFlowFlushError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartFlowFlushRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartFlowFlush` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartFlowFlush` | `xAmzTargetStartFlowFlushSchema` | `src/models/xamz-target-start-flow-flush.ts` |

### updateAvailabilityZoneChangeProtection

- **Signature**: `updateAvailabilityZoneChangeProtection(request: Operations.UpdateAvailabilityZoneChangeProtectionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateAvailabilityZoneChangeProtectionError>`
- **Wire**: `POST /#UpdateAvailabilityZoneChangeProtection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.UpdateAvailabilityZoneChangeProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateAvailabilityZoneChangeProtectionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAvailabilityZoneChangeProtection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAvailabilityZoneChangeProtection` | `xAmzTargetUpdateAvailabilityZoneChangeProtectionSchema` | `src/models/xamz-target-update-availability-zone-change-protection.ts` |

### updateFirewallAnalysisSettings

- **Signature**: `updateFirewallAnalysisSettings(request: Operations.UpdateFirewallAnalysisSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateFirewallAnalysisSettingsError>`
- **Wire**: `POST /#UpdateFirewallAnalysisSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.UpdateFirewallAnalysisSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateFirewallAnalysisSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateFirewallAnalysisSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateFirewallAnalysisSettings` | `xAmzTargetUpdateFirewallAnalysisSettingsSchema` | `src/models/xamz-target-update-firewall-analysis-settings.ts` |

### updateProxyRuleGroupPriorities

- **Signature**: `updateProxyRuleGroupPriorities(request: Operations.UpdateProxyRuleGroupPrioritiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateProxyRuleGroupPrioritiesError>`
- **Wire**: `POST /#UpdateProxyRuleGroupPriorities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.UpdateProxyRuleGroupPrioritiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateProxyRuleGroupPrioritiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxyRuleGroupPriorities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxyRuleGroupPriorities` | `xAmzTargetUpdateProxyRuleGroupPrioritiesSchema` | `src/models/xamz-target-update-proxy-rule-group-priorities.ts` |

### updateProxyRulePriorities

- **Signature**: `updateProxyRulePriorities(request: Operations.UpdateProxyRulePrioritiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateProxyRulePrioritiesError>`
- **Wire**: `POST /#UpdateProxyRulePriorities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.UpdateProxyRulePrioritiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateProxyRulePrioritiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxyRulePriorities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxyRulePriorities` | `xAmzTargetUpdateProxyRulePrioritiesSchema` | `src/models/xamz-target-update-proxy-rule-priorities.ts` |

### updateProxySettings

- **Signature**: `updateProxySettings(request: Operations.UpdateProxySettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateProxySettingsError>`
- **Wire**: `POST /#UpdateProxySettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `Operations.UpdateProxySettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateProxySettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProxySettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProxySettings` | `xAmzTargetUpdateProxySettingsSchema` | `src/models/xamz-target-update-proxy-settings.ts` |

