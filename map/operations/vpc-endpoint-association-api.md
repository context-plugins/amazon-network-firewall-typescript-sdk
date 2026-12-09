<!-- Generated file — do not edit; regenerated with the SDK. -->

# VpcEndpointAssociationApi — operations

Accessor: `client.vpcEndpointAssociationApi` · Source: `src/resources/vpc-endpoint-association-api.ts` · 4 operations · Request and error types: namespace `VpcEndpointAssociationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createVpcEndpointAssociation

- **Signature**: `createVpcEndpointAssociation(request: VpcEndpointAssociationApi.CreateVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, VpcEndpointAssociationApi.CreateVpcEndpointAssociationError>`
- **Wire**: `POST /#CreateVpcEndpointAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `VpcEndpointAssociationApi.CreateVpcEndpointAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcEndpointAssociationApi.CreateVpcEndpointAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi` | `xAmzTargetAwsNetworkFirewallVpcEndpointAssociationApiSchema` | `src/models/xamz-target-aws-network-firewall-vpc-endpoint-association-api.ts` |

### deleteVpcEndpointAssociation

- **Signature**: `deleteVpcEndpointAssociation(request: VpcEndpointAssociationApi.DeleteVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError>`
- **Wire**: `POST /#DeleteVpcEndpointAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcEndpointAssociationApi.DeleteVpcEndpointAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteVpcEndpointAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteVpcEndpointAssociation` | `xAmzTargetDeleteVpcEndpointAssociationSchema` | `src/models/xamz-target-delete-vpc-endpoint-association.ts` |

### describeVpcEndpointAssociation

- **Signature**: `describeVpcEndpointAssociation(request: VpcEndpointAssociationApi.DescribeVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError>`
- **Wire**: `POST /#DescribeVpcEndpointAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcEndpointAssociationApi.DescribeVpcEndpointAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeVpcEndpointAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeVpcEndpointAssociation` | `xAmzTargetDescribeVpcEndpointAssociationSchema` | `src/models/xamz-target-describe-vpc-endpoint-association.ts` |

### listVpcEndpointAssociations

- **Signature**: `listVpcEndpointAssociations(request: VpcEndpointAssociationApi.ListVpcEndpointAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, VpcEndpointAssociationApi.ListVpcEndpointAssociationsError>`
- **Wire**: `POST /#ListVpcEndpointAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `VpcEndpointAssociationApi.ListVpcEndpointAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VpcEndpointAssociationApi.ListVpcEndpointAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListVpcEndpointAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListVpcEndpointAssociations` | `xAmzTargetListVpcEndpointAssociationsSchema` | `src/models/xamz-target-list-vpc-endpoint-associations.ts` |

