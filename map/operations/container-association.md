<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContainerAssociation — operations

Accessor: `client.containerAssociation` · Source: `src/resources/container-association.ts` · 5 operations · Request and error types: namespace `ContainerAssociation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-network-firewall`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContainerAssociation

- **Signature**: `createContainerAssociation(request: ContainerAssociation.CreateContainerAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerAssociation.CreateContainerAssociationError>`
- **Wire**: `POST /#CreateContainerAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ContainerAssociation.CreateContainerAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerAssociation.CreateContainerAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsNetworkFirewallContainerAssociationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsNetworkFirewallContainerAssociationApi` | `xAmzTargetAwsNetworkFirewallContainerAssociationApiSchema` | `src/models/xamz-target-aws-network-firewall-container-association-api.ts` |

### deleteContainerAssociation

- **Signature**: `deleteContainerAssociation(request: ContainerAssociation.DeleteContainerAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerAssociation.DeleteContainerAssociationError>`
- **Wire**: `POST /#DeleteContainerAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ContainerAssociation.DeleteContainerAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerAssociation.DeleteContainerAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContainerAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContainerAssociation` | `xAmzTargetDeleteContainerAssociationSchema` | `src/models/xamz-target-delete-container-association.ts` |

### describeContainerAssociation

- **Signature**: `describeContainerAssociation(request: ContainerAssociation.DescribeContainerAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerAssociation.DescribeContainerAssociationError>`
- **Wire**: `POST /#DescribeContainerAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ContainerAssociation.DescribeContainerAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerAssociation.DescribeContainerAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeContainerAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeContainerAssociation` | `xAmzTargetDescribeContainerAssociationSchema` | `src/models/xamz-target-describe-container-association.ts` |

### listContainerAssociations

- **Signature**: `listContainerAssociations(request: ContainerAssociation.ListContainerAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerAssociation.ListContainerAssociationsError>`
- **Wire**: `POST /#ListContainerAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ContainerAssociation.ListContainerAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerAssociation.ListContainerAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContainerAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContainerAssociations` | `xAmzTargetListContainerAssociationsSchema` | `src/models/xamz-target-list-container-associations.ts` |

### updateContainerAssociation

- **Signature**: `updateContainerAssociation(request: ContainerAssociation.UpdateContainerAssociationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContainerAssociation.UpdateContainerAssociationError>`
- **Wire**: `POST /#UpdateContainerAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonNetworkFirewallError` with `kind: "api"`, an instance of `ContainerAssociation.UpdateContainerAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContainerAssociation.UpdateContainerAssociationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContainerAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContainerAssociation` | `xAmzTargetUpdateContainerAssociationSchema` | `src/models/xamz-target-update-container-association.ts` |

