<!-- Generated file — do not edit; regenerated with the SDK. -->

# NetworkFirewallTransitGatewayAttachment — operations

Accessor: `client.networkFirewallTransitGatewayAttachment` · Source: `src/resources/network-firewall-transit-gateway-attachment.ts` · 3 operations · Request and error types: namespace `NetworkFirewallTransitGatewayAttachment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptNetworkFirewallTransitGatewayAttachment

- **Signature**: `acceptNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError>`
- **Wire**: `POST /#AcceptNetworkFirewallTransitGatewayAttachment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi` | `xAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApiSchema` | `src/models/xamz-target-aws-network-firewall-network-firewall-transit-gateway-attachment-api.ts` |

### deleteNetworkFirewallTransitGatewayAttachment

- **Signature**: `deleteNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError>`
- **Wire**: `POST /#DeleteNetworkFirewallTransitGatewayAttachment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment` | `xAmzTargetDeleteNetworkFirewallTransitGatewayAttachmentSchema` | `src/models/xamz-target-delete-network-firewall-transit-gateway-attachment.ts` |

### rejectNetworkFirewallTransitGatewayAttachment

- **Signature**: `rejectNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise<undefined, NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError>`
- **Wire**: `POST /#RejectNetworkFirewallTransitGatewayAttachment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRejectNetworkFirewallTransitGatewayAttachment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRejectNetworkFirewallTransitGatewayAttachment` | `xAmzTargetRejectNetworkFirewallTransitGatewayAttachmentSchema` | `src/models/xamz-target-reject-network-firewall-transit-gateway-attachment.ts` |

