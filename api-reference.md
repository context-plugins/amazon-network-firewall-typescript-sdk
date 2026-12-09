# Reference

> Source: [AmazonNetworkFirewallClient](src/client.ts)

## AwsNetworkFirewall

> Source: [AwsNetworkFirewall](src/resources/aws-network-firewall.ts)

<details>
<summary><code>associateFirewallPolicy(request: AwsNetworkFirewall.AssociateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.AssociateFirewallPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a FirewallPolicy to a Firewall. A firewall policy defines how to monitor and manage your VPC network traffic, using a collection of inspection rule groups and other settings. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.associateFirewallPolicy({
    xAmzTarget: XAmzTarget.NetworkFirewall20201112AssociateFirewallPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.AssociateFirewallPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .associateFirewallPolicy({ xAmzTarget: XAmzTarget.NetworkFirewall20201112AssociateFirewallPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.associateFirewallPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.AssociateFirewallPolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.associateFirewallPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.AssociateFirewallPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associateSubnets(request: AwsNetworkFirewall.AssociateSubnetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.AssociateSubnetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.associateSubnets({
    xAmzTarget: XAmzTargetAssociateSubnets.NetworkFirewall20201112AssociateSubnets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.AssociateSubnetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .associateSubnets({ xAmzTarget: XAmzTargetAssociateSubnets.NetworkFirewall20201112AssociateSubnets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateSubnets](src/models/xamz-target-associate-subnets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.associateSubnets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.AssociateSubnetsError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.associateSubnets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.AssociateSubnetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFirewall(request: AwsNetworkFirewall.CreateFirewallRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.CreateFirewallError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. The firewall defines the configuration settings for an Network Firewall firewall. The settings that you can define at creation include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. After you create a firewall, you can provide additional settings, like the logging configuration. To update the settings for a firewall, you use the operations that apply to the settings themselves, for example UpdateLoggingConfiguration, AssociateSubnets, and UpdateFirewallDeleteProtection. To manage a firewall's tags, use the standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To retrieve information about firewalls, use ListFirewalls and DescribeFirewall. To generate a report on the last 30 days of traffic monitored by a firewall, use StartAnalysisReport.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.createFirewall({
    xAmzTarget: XAmzTargetCreateFirewall.NetworkFirewall20201112CreateFirewall,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.CreateFirewallError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .createFirewall({ xAmzTarget: XAmzTargetCreateFirewall.NetworkFirewall20201112CreateFirewall })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFirewall](src/models/xamz-target-create-firewall.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.createFirewall(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.CreateFirewallError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.createFirewall(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.CreateFirewallError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFirewallPolicy(request: AwsNetworkFirewall.CreateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.CreateFirewallPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the firewall policy for the firewall according to the specifications. An Network Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.createFirewallPolicy({
    xAmzTarget: XAmzTargetCreateFirewallPolicy.NetworkFirewall20201112CreateFirewallPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.CreateFirewallPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .createFirewallPolicy({
    xAmzTarget: XAmzTargetCreateFirewallPolicy.NetworkFirewall20201112CreateFirewallPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFirewallPolicy](src/models/xamz-target-create-firewall-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.createFirewallPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.CreateFirewallPolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.createFirewallPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.CreateFirewallPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRuleGroup(request: AwsNetworkFirewall.CreateRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.CreateRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. You provide your rule group specification in your request using either RuleGroup or Rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.createRuleGroup({
    xAmzTarget: XAmzTargetCreateRuleGroup.NetworkFirewall20201112CreateRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.CreateRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .createRuleGroup({ xAmzTarget: XAmzTargetCreateRuleGroup.NetworkFirewall20201112CreateRuleGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateRuleGroup](src/models/xamz-target-create-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.createRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.CreateRuleGroupError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.createRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.CreateRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTlsInspectionConfiguration(request: AwsNetworkFirewall.CreateTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.CreateTlsInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Network Firewall TLS inspection configuration. Network Firewall uses TLS inspection configurations to decrypt your firewall's inbound and outbound SSL/TLS traffic. After decryption, Network Firewall inspects the traffic according to your firewall policy's stateful rules, and then re-encrypts it before sending it to its destination. You can enable inspection of your firewall's inbound traffic, outbound traffic, or both. To use TLS inspection with your firewall, you must first import or provision certificates using ACM, create a TLS inspection configuration, add that configuration to a new firewall policy, and then associate that policy with your firewall. To update the settings for a TLS inspection configuration, use UpdateTLSInspectionConfiguration. To manage a TLS inspection configuration's tags, use the standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To retrieve information about TLS inspection configurations, use ListTLSInspectionConfigurations and DescribeTLSInspectionConfiguration. For more information about TLS inspection configurations, see Inspecting SSL/TLS traffic with TLS inspection configurations 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.createTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetCreateTlsInspectionConfiguration.NetworkFirewall20201112CreateTlsInspectionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.CreateTlsInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .createTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetCreateTlsInspectionConfiguration.NetworkFirewall20201112CreateTlsInspectionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateTlsInspectionConfiguration](src/models/xamz-target-create-tls-inspection-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.createTlsInspectionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.CreateTlsInspectionConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.createTlsInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.CreateTlsInspectionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFirewall(request: AwsNetworkFirewall.DeleteFirewallRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DeleteFirewallError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Firewall and its FirewallStatus. This operation requires the firewall's DeleteProtection flag to be FALSE. You can't revert this operation. You can check whether a firewall is in use by reviewing the route tables for the Availability Zones where you have firewall subnet mappings. Retrieve the subnet mappings by calling DescribeFirewall. You define and update the route tables through Amazon VPC. As needed, update the route tables for the zones to remove the firewall endpoints. When the route tables no longer use the firewall endpoints, you can remove the firewall safely. To delete a firewall, remove the delete protection if you need to using UpdateFirewallDeleteProtection, then delete the firewall by calling DeleteFirewall.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.deleteFirewall({
    xAmzTarget: XAmzTargetDeleteFirewall.NetworkFirewall20201112DeleteFirewall,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DeleteFirewallError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .deleteFirewall({ xAmzTarget: XAmzTargetDeleteFirewall.NetworkFirewall20201112DeleteFirewall })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFirewall](src/models/xamz-target-delete-firewall.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.deleteFirewall(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DeleteFirewallError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.deleteFirewall(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DeleteFirewallError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFirewallPolicy(request: AwsNetworkFirewall.DeleteFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DeleteFirewallPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified FirewallPolicy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.deleteFirewallPolicy({
    xAmzTarget: XAmzTargetDeleteFirewallPolicy.NetworkFirewall20201112DeleteFirewallPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DeleteFirewallPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .deleteFirewallPolicy({
    xAmzTarget: XAmzTargetDeleteFirewallPolicy.NetworkFirewall20201112DeleteFirewallPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFirewallPolicy](src/models/xamz-target-delete-firewall-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.deleteFirewallPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DeleteFirewallPolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.deleteFirewallPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DeleteFirewallPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourcePolicy(request: AwsNetworkFirewall.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource policy that you created in a PutResourcePolicy request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.deleteResourcePolicy({
    xAmzTarget: XAmzTargetDeleteResourcePolicy.NetworkFirewall20201112DeleteResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .deleteResourcePolicy({
    xAmzTarget: XAmzTargetDeleteResourcePolicy.NetworkFirewall20201112DeleteResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteResourcePolicy](src/models/xamz-target-delete-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.deleteResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DeleteResourcePolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRuleGroup(request: AwsNetworkFirewall.DeleteRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DeleteRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified RuleGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.deleteRuleGroup({
    xAmzTarget: XAmzTargetDeleteRuleGroup.NetworkFirewall20201112DeleteRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DeleteRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .deleteRuleGroup({ xAmzTarget: XAmzTargetDeleteRuleGroup.NetworkFirewall20201112DeleteRuleGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRuleGroup](src/models/xamz-target-delete-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.deleteRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DeleteRuleGroupError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.deleteRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DeleteRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTlsInspectionConfiguration(request: AwsNetworkFirewall.DeleteTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DeleteTlsInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified TLSInspectionConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.deleteTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetDeleteTlsInspectionConfiguration.NetworkFirewall20201112DeleteTlsInspectionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DeleteTlsInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .deleteTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetDeleteTlsInspectionConfiguration.NetworkFirewall20201112DeleteTlsInspectionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTlsInspectionConfiguration](src/models/xamz-target-delete-tls-inspection-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.deleteTlsInspectionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DeleteTlsInspectionConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.deleteTlsInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DeleteTlsInspectionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFirewall(request: AwsNetworkFirewall.DescribeFirewallRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeFirewallError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified firewall.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeFirewall({
    xAmzTarget: XAmzTargetDescribeFirewall.NetworkFirewall20201112DescribeFirewall,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeFirewallError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeFirewall({ xAmzTarget: XAmzTargetDescribeFirewall.NetworkFirewall20201112DescribeFirewall })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFirewall](src/models/xamz-target-describe-firewall.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeFirewall(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeFirewallError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeFirewall(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeFirewallError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFirewallPolicy(request: AwsNetworkFirewall.DescribeFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeFirewallPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified firewall policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeFirewallPolicy({
    xAmzTarget: XAmzTargetDescribeFirewallPolicy.NetworkFirewall20201112DescribeFirewallPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeFirewallPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeFirewallPolicy({
    xAmzTarget: XAmzTargetDescribeFirewallPolicy.NetworkFirewall20201112DescribeFirewallPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFirewallPolicy](src/models/xamz-target-describe-firewall-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeFirewallPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeFirewallPolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeFirewallPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeFirewallPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoggingConfiguration(request: AwsNetworkFirewall.DescribeLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the logging configuration for the specified firewall.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeLoggingConfiguration({
    xAmzTarget: XAmzTargetDescribeLoggingConfiguration.NetworkFirewall20201112DescribeLoggingConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeLoggingConfiguration({
    xAmzTarget: XAmzTargetDescribeLoggingConfiguration.NetworkFirewall20201112DescribeLoggingConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLoggingConfiguration](src/models/xamz-target-describe-logging-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeLoggingConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeLoggingConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeLoggingConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeResourcePolicy(request: AwsNetworkFirewall.DescribeResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a resource policy that you created in a PutResourcePolicy request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeResourcePolicy({
    xAmzTarget: XAmzTargetDescribeResourcePolicy.NetworkFirewall20201112DescribeResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeResourcePolicy({
    xAmzTarget: XAmzTargetDescribeResourcePolicy.NetworkFirewall20201112DescribeResourcePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeResourcePolicy](src/models/xamz-target-describe-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeResourcePolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuleGroup(request: AwsNetworkFirewall.DescribeRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified rule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeRuleGroup({
    xAmzTarget: XAmzTargetDescribeRuleGroup.NetworkFirewall20201112DescribeRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeRuleGroup({ xAmzTarget: XAmzTargetDescribeRuleGroup.NetworkFirewall20201112DescribeRuleGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRuleGroup](src/models/xamz-target-describe-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeRuleGroupError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuleGroupMetadata(request: AwsNetworkFirewall.DescribeRuleGroupMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeRuleGroupMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling DescribeRuleGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeRuleGroupMetadata({
    xAmzTarget: XAmzTargetDescribeRuleGroupMetadata.NetworkFirewall20201112DescribeRuleGroupMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeRuleGroupMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeRuleGroupMetadata({
    xAmzTarget: XAmzTargetDescribeRuleGroupMetadata.NetworkFirewall20201112DescribeRuleGroupMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRuleGroupMetadata](src/models/xamz-target-describe-rule-group-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeRuleGroupMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeRuleGroupMetadataError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeRuleGroupMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeRuleGroupMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTlsInspectionConfiguration(request: AwsNetworkFirewall.DescribeTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DescribeTlsInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified TLS inspection configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.describeTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetDescribeTlsInspectionConfiguration.NetworkFirewall20201112DescribeTlsInspectionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DescribeTlsInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .describeTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetDescribeTlsInspectionConfiguration.NetworkFirewall20201112DescribeTlsInspectionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTlsInspectionConfiguration](src/models/xamz-target-describe-tls-inspection-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.describeTlsInspectionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DescribeTlsInspectionConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.describeTlsInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DescribeTlsInspectionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateSubnets(request: AwsNetworkFirewall.DisassociateSubnetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.DisassociateSubnetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.disassociateSubnets({
    xAmzTarget: XAmzTargetDisassociateSubnets.NetworkFirewall20201112DisassociateSubnets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.DisassociateSubnetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .disassociateSubnets({
    xAmzTarget: XAmzTargetDisassociateSubnets.NetworkFirewall20201112DisassociateSubnets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateSubnets](src/models/xamz-target-disassociate-subnets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.disassociateSubnets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.DisassociateSubnetsError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.disassociateSubnets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.DisassociateSubnetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFirewallPolicies(request: AwsNetworkFirewall.ListFirewallPoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.ListFirewallPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.listFirewallPolicies({
    xAmzTarget: XAmzTargetListFirewallPolicies.NetworkFirewall20201112ListFirewallPolicies,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.ListFirewallPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .listFirewallPolicies({
    xAmzTarget: XAmzTargetListFirewallPolicies.NetworkFirewall20201112ListFirewallPolicies,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFirewallPolicies](src/models/xamz-target-list-firewall-policies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.listFirewallPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.ListFirewallPoliciesError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.listFirewallPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.ListFirewallPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFirewalls(request: AwsNetworkFirewall.ListFirewallsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.ListFirewallsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs. Depending on your setting for max results and the number of firewalls, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.listFirewalls({
    xAmzTarget: XAmzTargetListFirewalls.NetworkFirewall20201112ListFirewalls,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.ListFirewallsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .listFirewalls({ xAmzTarget: XAmzTargetListFirewalls.NetworkFirewall20201112ListFirewalls })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFirewalls](src/models/xamz-target-list-firewalls.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.listFirewalls(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.ListFirewallsError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.listFirewalls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.ListFirewallsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRuleGroups(request: AwsNetworkFirewall.ListRuleGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.ListRuleGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.listRuleGroups({
    xAmzTarget: XAmzTargetListRuleGroups.NetworkFirewall20201112ListRuleGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.ListRuleGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .listRuleGroups({ xAmzTarget: XAmzTargetListRuleGroups.NetworkFirewall20201112ListRuleGroups })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRuleGroups](src/models/xamz-target-list-rule-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.listRuleGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.ListRuleGroupsError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.listRuleGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.ListRuleGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTlsInspectionConfigurations(request: AwsNetworkFirewall.ListTlsInspectionConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.ListTlsInspectionConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.listTlsInspectionConfigurations({
    xAmzTarget:
      XAmzTargetListTlsInspectionConfigurations.NetworkFirewall20201112ListTlsInspectionConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.ListTlsInspectionConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .listTlsInspectionConfigurations({
    xAmzTarget:
      XAmzTargetListTlsInspectionConfigurations.NetworkFirewall20201112ListTlsInspectionConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTlsInspectionConfigurations](src/models/xamz-target-list-tls-inspection-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.listTlsInspectionConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.ListTlsInspectionConfigurationsError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.listTlsInspectionConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.ListTlsInspectionConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsNetworkFirewall.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.NetworkFirewall20201112ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.NetworkFirewall20201112ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.ListTagsForResourceError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourcePolicy(request: AwsNetworkFirewall.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an IAM policy for your rule group, firewall policy, or firewall. Use this to share these resources between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. For information about using sharing with Network Firewall resources, see Sharing Network Firewall resources in the Network Firewall Developer Guide. Use this operation to create or update a resource policy for your Network Firewall rule group, firewall policy, or firewall. In the resource policy, you specify the accounts that you want to share the Network Firewall resource with and the operations that you want the accounts to be able to perform. When you add an account in the resource policy, you then run the following Resource Access Manager (RAM) operations to access and accept the shared resource. GetResourceShareInvitations - Returns the Amazon Resource Names (ARNs) of the resource share invitations. AcceptResourceShareInvitation - Accepts the share invitation for a specified resource share. For additional information about resource sharing using RAM, see Resource Access Manager User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.putResourcePolicy({
    xAmzTarget: XAmzTargetPutResourcePolicy.NetworkFirewall20201112PutResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .putResourcePolicy({ xAmzTarget: XAmzTargetPutResourcePolicy.NetworkFirewall20201112PutResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourcePolicy](src/models/xamz-target-put-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.putResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.PutResourcePolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsNetworkFirewall.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.tagResource({
    xAmzTarget: XAmzTargetTagResource.NetworkFirewall20201112TagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .tagResource({ xAmzTarget: XAmzTargetTagResource.NetworkFirewall20201112TagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.TagResourceError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsNetworkFirewall.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. You can manage tags for the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.untagResource({
    xAmzTarget: XAmzTargetUntagResource.NetworkFirewall20201112UntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.NetworkFirewall20201112UntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UntagResourceError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallDeleteProtection(request: AwsNetworkFirewall.UpdateFirewallDeleteProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateFirewallDeleteProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the flag, DeleteProtection, which indicates whether it is possible to delete the firewall. If the flag is set to TRUE, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateFirewallDeleteProtection({
    xAmzTarget:
      XAmzTargetUpdateFirewallDeleteProtection.NetworkFirewall20201112UpdateFirewallDeleteProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateFirewallDeleteProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateFirewallDeleteProtection({
    xAmzTarget:
      XAmzTargetUpdateFirewallDeleteProtection.NetworkFirewall20201112UpdateFirewallDeleteProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallDeleteProtection](src/models/xamz-target-update-firewall-delete-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateFirewallDeleteProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateFirewallDeleteProtectionError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateFirewallDeleteProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateFirewallDeleteProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallDescription(request: AwsNetworkFirewall.UpdateFirewallDescriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateFirewallDescriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateFirewallDescription({
    xAmzTarget: XAmzTargetUpdateFirewallDescription.NetworkFirewall20201112UpdateFirewallDescription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateFirewallDescriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateFirewallDescription({
    xAmzTarget: XAmzTargetUpdateFirewallDescription.NetworkFirewall20201112UpdateFirewallDescription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallDescription](src/models/xamz-target-update-firewall-description.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateFirewallDescription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateFirewallDescriptionError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateFirewallDescription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateFirewallDescriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallEncryptionConfiguration(request: AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A complex type that contains settings for encryption of your firewall resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateFirewallEncryptionConfiguration({
    xAmzTarget:
      XAmzTargetUpdateFirewallEncryptionConfiguration.NetworkFirewall20201112UpdateFirewallEncryptionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateFirewallEncryptionConfiguration({
    xAmzTarget:
      XAmzTargetUpdateFirewallEncryptionConfiguration.NetworkFirewall20201112UpdateFirewallEncryptionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallEncryptionConfiguration](src/models/xamz-target-update-firewall-encryption-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateFirewallEncryptionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateFirewallEncryptionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallPolicy(request: AwsNetworkFirewall.UpdateFirewallPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateFirewallPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified firewall policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateFirewallPolicy({
    xAmzTarget: XAmzTargetUpdateFirewallPolicy.NetworkFirewall20201112UpdateFirewallPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateFirewallPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateFirewallPolicy({
    xAmzTarget: XAmzTargetUpdateFirewallPolicy.NetworkFirewall20201112UpdateFirewallPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallPolicy](src/models/xamz-target-update-firewall-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateFirewallPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateFirewallPolicyError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateFirewallPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateFirewallPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallPolicyChangeProtection(request: AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the flag, ChangeProtection, which indicates whether it is possible to change the firewall. If the flag is set to TRUE, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateFirewallPolicyChangeProtection({
    xAmzTarget:
      XAmzTargetUpdateFirewallPolicyChangeProtection.NetworkFirewall20201112UpdateFirewallPolicyChangeProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateFirewallPolicyChangeProtection({
    xAmzTarget:
      XAmzTargetUpdateFirewallPolicyChangeProtection.NetworkFirewall20201112UpdateFirewallPolicyChangeProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallPolicyChangeProtection](src/models/xamz-target-update-firewall-policy-change-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateFirewallPolicyChangeProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateFirewallPolicyChangeProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLoggingConfiguration(request: AwsNetworkFirewall.UpdateLoggingConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateLoggingConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the logging configuration for the specified firewall. To change the logging configuration, retrieve the LoggingConfiguration by calling DescribeLoggingConfiguration, then change it and provide the modified object to this update call. You must change the logging configuration one LogDestinationConfig at a time inside the retrieved LoggingConfiguration object. You can perform only one of the following actions in any call to UpdateLoggingConfiguration: Create a new log destination object by adding a single LogDestinationConfig array element to LogDestinationConfigs. Delete a log destination object by removing a single LogDestinationConfig array element from LogDestinationConfigs. Change the LogDestination setting in a single LogDestinationConfig array element. You can't change the LogDestinationType or LogType in a LogDestinationConfig. To change these settings, delete the existing LogDestinationConfig object and create a new one, using two separate calls to this update operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateLoggingConfiguration({
    xAmzTarget: XAmzTargetUpdateLoggingConfiguration.NetworkFirewall20201112UpdateLoggingConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateLoggingConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateLoggingConfiguration({
    xAmzTarget: XAmzTargetUpdateLoggingConfiguration.NetworkFirewall20201112UpdateLoggingConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateLoggingConfiguration](src/models/xamz-target-update-logging-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateLoggingConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateLoggingConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateLoggingConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateLoggingConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRuleGroup(request: AwsNetworkFirewall.UpdateRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. To update a rule group, first call DescribeRuleGroup to retrieve the current RuleGroup object, update the object as needed, and then provide the updated object to this call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateRuleGroup({
    xAmzTarget: XAmzTargetUpdateRuleGroup.NetworkFirewall20201112UpdateRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateRuleGroup({ xAmzTarget: XAmzTargetUpdateRuleGroup.NetworkFirewall20201112UpdateRuleGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRuleGroup](src/models/xamz-target-update-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateRuleGroupError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubnetChangeProtection(request: AwsNetworkFirewall.UpdateSubnetChangeProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateSubnetChangeProtectionError&gt;</code></summary>

<dl>
<dd>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateSubnetChangeProtection({
    xAmzTarget: XAmzTargetUpdateSubnetChangeProtection.NetworkFirewall20201112UpdateSubnetChangeProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateSubnetChangeProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateSubnetChangeProtection({
    xAmzTarget: XAmzTargetUpdateSubnetChangeProtection.NetworkFirewall20201112UpdateSubnetChangeProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSubnetChangeProtection](src/models/xamz-target-update-subnet-change-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateSubnetChangeProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateSubnetChangeProtectionError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateSubnetChangeProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateSubnetChangeProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTlsInspectionConfiguration(request: AwsNetworkFirewall.UpdateTlsInspectionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsNetworkFirewall.UpdateTlsInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by referencing it in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. To update a TLS inspection configuration, first call DescribeTLSInspectionConfiguration to retrieve the current TLSInspectionConfiguration object, update the object as needed, and then provide the updated object to this call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsNetworkFirewall.updateTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetUpdateTlsInspectionConfiguration.NetworkFirewall20201112UpdateTlsInspectionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsNetworkFirewall.UpdateTlsInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsNetworkFirewall
  .updateTlsInspectionConfiguration({
    xAmzTarget:
      XAmzTargetUpdateTlsInspectionConfiguration.NetworkFirewall20201112UpdateTlsInspectionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTlsInspectionConfiguration](src/models/xamz-target-update-tls-inspection-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsNetworkFirewall.updateTlsInspectionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsNetworkFirewall.UpdateTlsInspectionConfigurationError](src/resources/aws-network-firewall.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsNetworkFirewall.updateTlsInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsNetworkFirewall.UpdateTlsInspectionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContainerAssociation

> Source: [ContainerAssociation](src/resources/container-association.ts)

<details>
<summary><code>createContainerAssociation(request: ContainerAssociation.CreateContainerAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerAssociation.CreateContainerAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Network Firewall container association. The association monitors container lifecycle events in your Amazon ECS or Amazon EKS clusters and resolves running container addresses for use in firewall rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerAssociation.createContainerAssociation({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallContainerAssociationApi.NetworkFirewall20201112CreateContainerAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerAssociation.CreateContainerAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerAssociation
  .createContainerAssociation({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallContainerAssociationApi.NetworkFirewall20201112CreateContainerAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallContainerAssociationApi](src/models/xamz-target-aws-network-firewall-container-association-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerAssociation.createContainerAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerAssociation.CreateContainerAssociationError](src/resources/container-association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerAssociation.createContainerAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerAssociation.CreateContainerAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContainerAssociation(request: ContainerAssociation.DeleteContainerAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerAssociation.DeleteContainerAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a container association. The resource transitions to a DELETING state. Deletion is asynchronous - Network Firewall returns immediately while cleanup proceeds in the background. You can't delete a container association while a rule group references it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerAssociation.deleteContainerAssociation({
    xAmzTarget: XAmzTargetDeleteContainerAssociation.NetworkFirewall20201112DeleteContainerAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerAssociation.DeleteContainerAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerAssociation
  .deleteContainerAssociation({
    xAmzTarget: XAmzTargetDeleteContainerAssociation.NetworkFirewall20201112DeleteContainerAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContainerAssociation](src/models/xamz-target-delete-container-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerAssociation.deleteContainerAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerAssociation.DeleteContainerAssociationError](src/resources/container-association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerAssociation.deleteContainerAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerAssociation.DeleteContainerAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContainerAssociation(request: ContainerAssociation.DescribeContainerAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerAssociation.DescribeContainerAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration and status of a container association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerAssociation.describeContainerAssociation({
    xAmzTarget: XAmzTargetDescribeContainerAssociation.NetworkFirewall20201112DescribeContainerAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerAssociation.DescribeContainerAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerAssociation
  .describeContainerAssociation({
    xAmzTarget: XAmzTargetDescribeContainerAssociation.NetworkFirewall20201112DescribeContainerAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeContainerAssociation](src/models/xamz-target-describe-container-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerAssociation.describeContainerAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerAssociation.DescribeContainerAssociationError](src/resources/container-association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerAssociation.describeContainerAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerAssociation.DescribeContainerAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContainerAssociations(request: ContainerAssociation.ListContainerAssociationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerAssociation.ListContainerAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the container associations in your account and Region. Use the NextToken parameter in subsequent requests to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerAssociation.listContainerAssociations({
    xAmzTarget: XAmzTargetListContainerAssociations.NetworkFirewall20201112ListContainerAssociations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerAssociation.ListContainerAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerAssociation
  .listContainerAssociations({
    xAmzTarget: XAmzTargetListContainerAssociations.NetworkFirewall20201112ListContainerAssociations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContainerAssociations](src/models/xamz-target-list-container-associations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerAssociation.listContainerAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerAssociation.ListContainerAssociationsError](src/resources/container-association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerAssociation.listContainerAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerAssociation.ListContainerAssociationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContainerAssociation(request: ContainerAssociation.UpdateContainerAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContainerAssociation.UpdateContainerAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the monitoring configurations and description of a container association. You can't change the container type after creation. Provide an update token to enable optimistic concurrency control.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.containerAssociation.updateContainerAssociation({
    xAmzTarget: XAmzTargetUpdateContainerAssociation.NetworkFirewall20201112UpdateContainerAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContainerAssociation.UpdateContainerAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.containerAssociation
  .updateContainerAssociation({
    xAmzTarget: XAmzTargetUpdateContainerAssociation.NetworkFirewall20201112UpdateContainerAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContainerAssociation](src/models/xamz-target-update-container-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.containerAssociation.updateContainerAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContainerAssociation.UpdateContainerAssociationError](src/resources/container-association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.containerAssociation.updateContainerAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContainerAssociation.UpdateContainerAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FirewallPolicyV2Api

> Source: [FirewallPolicyV2Api](src/resources/firewall-policy-v2-api.ts)

<details>
<summary><code>createFirewallPolicyV2(request: FirewallPolicyV2Api.CreateFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FirewallPolicyV2Api.CreateFirewallPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Next Generation policy according to the specifications. A Next Generation policy defines the behavior of a firewall in a collection of firewall engine and IPS engine rule groups and other settings. You can use one firewall policy for multiple firewalls. For more information, see Next Generation policies in the Network Firewall Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.firewallPolicyV2Api.createFirewallPolicyV2({
    xAmzTarget: XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api.NetworkFirewall20201112CreateFirewallPolicyV2,
  });
} catch (err) {
  // TODO: Handle 'err' of type FirewallPolicyV2Api.CreateFirewallPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.firewallPolicyV2Api
  .createFirewallPolicyV2({
    xAmzTarget: XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api.NetworkFirewall20201112CreateFirewallPolicyV2,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api](src/models/xamz-target-aws-network-firewall-firewall-policy-v2-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.firewallPolicyV2Api.createFirewallPolicyV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FirewallPolicyV2Api.CreateFirewallPolicyV2Error](src/resources/firewall-policy-v2-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.firewallPolicyV2Api.createFirewallPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FirewallPolicyV2Api.CreateFirewallPolicyV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFirewallPolicyV2(request: FirewallPolicyV2Api.DeleteFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FirewallPolicyV2Api.DeleteFirewallPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified FirewallPolicyV2.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.firewallPolicyV2Api.deleteFirewallPolicyV2({
    xAmzTarget: XAmzTargetDeleteFirewallPolicyV2.NetworkFirewall20201112DeleteFirewallPolicyV2,
  });
} catch (err) {
  // TODO: Handle 'err' of type FirewallPolicyV2Api.DeleteFirewallPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.firewallPolicyV2Api
  .deleteFirewallPolicyV2({
    xAmzTarget: XAmzTargetDeleteFirewallPolicyV2.NetworkFirewall20201112DeleteFirewallPolicyV2,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFirewallPolicyV2](src/models/xamz-target-delete-firewall-policy-v2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.firewallPolicyV2Api.deleteFirewallPolicyV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FirewallPolicyV2Api.DeleteFirewallPolicyV2Error](src/resources/firewall-policy-v2-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.firewallPolicyV2Api.deleteFirewallPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FirewallPolicyV2Api.DeleteFirewallPolicyV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFirewallPolicyV2(request: FirewallPolicyV2Api.DescribeFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FirewallPolicyV2Api.DescribeFirewallPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified Next Generation policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.firewallPolicyV2Api.describeFirewallPolicyV2({
    xAmzTarget: XAmzTargetDescribeFirewallPolicyV2.NetworkFirewall20201112DescribeFirewallPolicyV2,
  });
} catch (err) {
  // TODO: Handle 'err' of type FirewallPolicyV2Api.DescribeFirewallPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.firewallPolicyV2Api
  .describeFirewallPolicyV2({
    xAmzTarget: XAmzTargetDescribeFirewallPolicyV2.NetworkFirewall20201112DescribeFirewallPolicyV2,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFirewallPolicyV2](src/models/xamz-target-describe-firewall-policy-v2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.firewallPolicyV2Api.describeFirewallPolicyV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FirewallPolicyV2Api.DescribeFirewallPolicyV2Error](src/resources/firewall-policy-v2-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.firewallPolicyV2Api.describeFirewallPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FirewallPolicyV2Api.DescribeFirewallPolicyV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallPolicyV2(request: FirewallPolicyV2Api.UpdateFirewallPolicyV2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, FirewallPolicyV2Api.UpdateFirewallPolicyV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified Next Generation policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.firewallPolicyV2Api.updateFirewallPolicyV2({
    xAmzTarget: XAmzTargetUpdateFirewallPolicyV2.NetworkFirewall20201112UpdateFirewallPolicyV2,
  });
} catch (err) {
  // TODO: Handle 'err' of type FirewallPolicyV2Api.UpdateFirewallPolicyV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.firewallPolicyV2Api
  .updateFirewallPolicyV2({
    xAmzTarget: XAmzTargetUpdateFirewallPolicyV2.NetworkFirewall20201112UpdateFirewallPolicyV2,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallPolicyV2](src/models/xamz-target-update-firewall-policy-v2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.firewallPolicyV2Api.updateFirewallPolicyV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[FirewallPolicyV2Api.UpdateFirewallPolicyV2Error](src/resources/firewall-policy-v2-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.firewallPolicyV2Api.updateFirewallPolicyV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, FirewallPolicyV2Api.UpdateFirewallPolicyV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## NetworkFirewallTransitGatewayAttachment

> Source: [NetworkFirewallTransitGatewayAttachment](src/resources/network-firewall-transit-gateway-attachment.ts)

<details>
<summary><code>acceptNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a transit gateway attachment request for Network Firewall. When you accept the attachment request, Network Firewall creates the necessary routing components to enable traffic flow between the transit gateway and firewall endpoints. You must accept a transit gateway attachment to complete the creation of a transit gateway-attached firewall, unless auto-accept is enabled on the transit gateway. After acceptance, use DescribeFirewall to verify the firewall status. To reject an attachment instead of accepting it, use RejectNetworkFirewallTransitGatewayAttachment. It can take several minutes for the attachment acceptance to complete and the firewall to become available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.networkFirewallTransitGatewayAttachment.acceptNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi.NetworkFirewall20201112AcceptNetworkFirewallTransitGatewayAttachment,
  });
} catch (err) {
  // TODO: Handle 'err' of type NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkFirewallTransitGatewayAttachment
  .acceptNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi.NetworkFirewall20201112AcceptNetworkFirewallTransitGatewayAttachment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi](src/models/xamz-target-aws-network-firewall-network-firewall-transit-gateway-attachment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkFirewallTransitGatewayAttachment.acceptNetworkFirewallTransitGatewayAttachment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError](src/resources/network-firewall-transit-gateway-attachment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkFirewallTransitGatewayAttachment.acceptNetworkFirewallTransitGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the transit gateway owner can delete the attachment. After you delete a transit gateway attachment, traffic will no longer flow through the firewall endpoints. After you initiate the delete operation, use DescribeFirewall to monitor the deletion status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.networkFirewallTransitGatewayAttachment.deleteNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment.NetworkFirewall20201112DeleteNetworkFirewallTransitGatewayAttachment,
  });
} catch (err) {
  // TODO: Handle 'err' of type NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkFirewallTransitGatewayAttachment
  .deleteNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment.NetworkFirewall20201112DeleteNetworkFirewallTransitGatewayAttachment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment](src/models/xamz-target-delete-network-firewall-transit-gateway-attachment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkFirewallTransitGatewayAttachment.deleteNetworkFirewallTransitGatewayAttachment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError](src/resources/network-firewall-transit-gateway-attachment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkFirewallTransitGatewayAttachment.deleteNetworkFirewallTransitGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectNetworkFirewallTransitGatewayAttachment(request: NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a transit gateway attachment request for Network Firewall. When you reject the attachment request, Network Firewall cancels the creation of routing components between the transit gateway and firewall endpoints. Only the transit gateway owner can reject the attachment. After rejection, no traffic will flow through the firewall endpoints for this attachment. Use DescribeFirewall to monitor the rejection status. To accept the attachment instead of rejecting it, use AcceptNetworkFirewallTransitGatewayAttachment. Once rejected, you cannot reverse this action. To establish connectivity, you must create a new transit gateway-attached firewall.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.networkFirewallTransitGatewayAttachment.rejectNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetRejectNetworkFirewallTransitGatewayAttachment.NetworkFirewall20201112RejectNetworkFirewallTransitGatewayAttachment,
  });
} catch (err) {
  // TODO: Handle 'err' of type NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.networkFirewallTransitGatewayAttachment
  .rejectNetworkFirewallTransitGatewayAttachment({
    xAmzTarget:
      XAmzTargetRejectNetworkFirewallTransitGatewayAttachment.NetworkFirewall20201112RejectNetworkFirewallTransitGatewayAttachment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRejectNetworkFirewallTransitGatewayAttachment](src/models/xamz-target-reject-network-firewall-transit-gateway-attachment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.networkFirewallTransitGatewayAttachment.rejectNetworkFirewallTransitGatewayAttachment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError](src/resources/network-firewall-transit-gateway-attachment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.networkFirewallTransitGatewayAttachment.rejectNetworkFirewallTransitGatewayAttachment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateAvailabilityZones(request: Operations.AssociateAvailabilityZonesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociateAvailabilityZonesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified Availability Zones with a transit gateway-attached firewall. For each Availability Zone, Network Firewall creates a firewall endpoint to process traffic. You can specify one or more Availability Zones where you want to deploy the firewall. After adding Availability Zones, you must update your transit gateway route tables to direct traffic through the new firewall endpoints. Use DescribeFirewall to monitor the status of the new endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associateAvailabilityZones({
    xAmzTarget: XAmzTargetAwsNetworkFirewallOperationsApi.NetworkFirewall20201112AssociateAvailabilityZones,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateAvailabilityZonesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateAvailabilityZones({
    xAmzTarget: XAmzTargetAwsNetworkFirewallOperationsApi.NetworkFirewall20201112AssociateAvailabilityZones,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallOperationsApi](src/models/xamz-target-aws-network-firewall-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateAvailabilityZones(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociateAvailabilityZonesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateAvailabilityZones(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociateAvailabilityZonesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>attachRuleGroupsToProxyConfiguration(request: Operations.AttachRuleGroupsToProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AttachRuleGroupsToProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Attaches ProxyRuleGroup resources to a ProxyConfiguration A Proxy Configuration defines the monitoring and protection behavior for a Proxy. The details of the behavior are defined in the rule groups that you add to your configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.attachRuleGroupsToProxyConfiguration({
    xAmzTarget:
      XAmzTargetAttachRuleGroupsToProxyConfiguration.NetworkFirewall20201112AttachRuleGroupsToProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AttachRuleGroupsToProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .attachRuleGroupsToProxyConfiguration({
    xAmzTarget:
      XAmzTargetAttachRuleGroupsToProxyConfiguration.NetworkFirewall20201112AttachRuleGroupsToProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAttachRuleGroupsToProxyConfiguration](src/models/xamz-target-attach-rule-groups-to-proxy-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.attachRuleGroupsToProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AttachRuleGroupsToProxyConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.attachRuleGroupsToProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AttachRuleGroupsToProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFirewallMetadata(request: Operations.DescribeFirewallMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeFirewallMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the high-level information about a firewall, including the Availability Zones where the Firewall is currently in use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeFirewallMetadata({
    xAmzTarget: XAmzTargetDescribeFirewallMetadata.NetworkFirewall20201112DescribeFirewallMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFirewallMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFirewallMetadata({
    xAmzTarget: XAmzTargetDescribeFirewallMetadata.NetworkFirewall20201112DescribeFirewallMetadata,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFirewallMetadata](src/models/xamz-target-describe-firewall-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFirewallMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeFirewallMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFirewallMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeFirewallMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFlowOperation(request: Operations.DescribeFlowOperationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeFlowOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns key information about a specific flow operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeFlowOperation({
    xAmzTarget: XAmzTargetDescribeFlowOperation.NetworkFirewall20201112DescribeFlowOperation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeFlowOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeFlowOperation({
    xAmzTarget: XAmzTargetDescribeFlowOperation.NetworkFirewall20201112DescribeFlowOperation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFlowOperation](src/models/xamz-target-describe-flow-operation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeFlowOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeFlowOperationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeFlowOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeFlowOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRuleGroupSummary(request: Operations.DescribeRuleGroupSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeRuleGroupSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information for a stateful rule group. For active threat defense Amazon Web Services managed rule groups, this operation provides insight into the protections enabled by the rule group, based on Suricata rule metadata fields. Summaries are available for rule groups you manage and for active threat defense Amazon Web Services managed rule groups. To modify how threat information appears in summaries, use the SummaryConfiguration parameter in UpdateRuleGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeRuleGroupSummary({
    xAmzTarget: XAmzTargetDescribeRuleGroupSummary.NetworkFirewall20201112DescribeRuleGroupSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeRuleGroupSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeRuleGroupSummary({
    xAmzTarget: XAmzTargetDescribeRuleGroupSummary.NetworkFirewall20201112DescribeRuleGroupSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRuleGroupSummary](src/models/xamz-target-describe-rule-group-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeRuleGroupSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeRuleGroupSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeRuleGroupSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeRuleGroupSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachRuleGroupsFromProxyConfiguration(request: Operations.DetachRuleGroupsFromProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DetachRuleGroupsFromProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detaches ProxyRuleGroup resources from a ProxyConfiguration A Proxy Configuration defines the monitoring and protection behavior for a Proxy. The details of the behavior are defined in the rule groups that you add to your configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.detachRuleGroupsFromProxyConfiguration({
    xAmzTarget:
      XAmzTargetDetachRuleGroupsFromProxyConfiguration.NetworkFirewall20201112DetachRuleGroupsFromProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DetachRuleGroupsFromProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .detachRuleGroupsFromProxyConfiguration({
    xAmzTarget:
      XAmzTargetDetachRuleGroupsFromProxyConfiguration.NetworkFirewall20201112DetachRuleGroupsFromProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDetachRuleGroupsFromProxyConfiguration](src/models/xamz-target-detach-rule-groups-from-proxy-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detachRuleGroupsFromProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DetachRuleGroupsFromProxyConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.detachRuleGroupsFromProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DetachRuleGroupsFromProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAvailabilityZones(request: Operations.DisassociateAvailabilityZonesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociateAvailabilityZonesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified Availability Zone associations from a transit gateway-attached firewall. This removes the firewall endpoints from these Availability Zones and stops traffic filtering in those zones. Before removing an Availability Zone, ensure you've updated your transit gateway route tables to redirect traffic appropriately. If AvailabilityZoneChangeProtection is enabled, you must first disable it using UpdateAvailabilityZoneChangeProtection. To verify the status of your Availability Zone changes, use DescribeFirewall.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociateAvailabilityZones({
    xAmzTarget: XAmzTargetDisassociateAvailabilityZones.NetworkFirewall20201112DisassociateAvailabilityZones,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateAvailabilityZonesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateAvailabilityZones({
    xAmzTarget: XAmzTargetDisassociateAvailabilityZones.NetworkFirewall20201112DisassociateAvailabilityZones,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateAvailabilityZones](src/models/xamz-target-disassociate-availability-zones.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateAvailabilityZones(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociateAvailabilityZonesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateAvailabilityZones(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociateAvailabilityZonesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnalysisReportResults(request: Operations.GetAnalysisReportResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAnalysisReportResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The results of a COMPLETED analysis report generated with StartAnalysisReport. For more information, see AnalysisTypeReportResult.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAnalysisReportResults({
    xAmzTarget: XAmzTargetGetAnalysisReportResults.NetworkFirewall20201112GetAnalysisReportResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAnalysisReportResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAnalysisReportResults({
    xAmzTarget: XAmzTargetGetAnalysisReportResults.NetworkFirewall20201112GetAnalysisReportResults,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAnalysisReportResults](src/models/xamz-target-get-analysis-report-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAnalysisReportResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAnalysisReportResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAnalysisReportResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAnalysisReportResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnalysisReports(request: Operations.ListAnalysisReportsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAnalysisReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all traffic analysis reports generated within the last 30 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAnalysisReports({
    xAmzTarget: XAmzTargetListAnalysisReports.NetworkFirewall20201112ListAnalysisReports,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAnalysisReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAnalysisReports({
    xAmzTarget: XAmzTargetListAnalysisReports.NetworkFirewall20201112ListAnalysisReports,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAnalysisReports](src/models/xamz-target-list-analysis-reports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAnalysisReports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAnalysisReportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAnalysisReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAnalysisReportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFirewallPoliciesV2(request: Operations.ListFirewallPoliciesV2RequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFirewallPoliciesV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the Next Generation policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFirewallPoliciesV2({
    xAmzTarget: XAmzTargetListFirewallPoliciesV2.NetworkFirewall20201112ListFirewallPoliciesV2,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFirewallPoliciesV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFirewallPoliciesV2({
    xAmzTarget: XAmzTargetListFirewallPoliciesV2.NetworkFirewall20201112ListFirewallPoliciesV2,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFirewallPoliciesV2](src/models/xamz-target-list-firewall-policies-v2.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFirewallPoliciesV2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFirewallPoliciesV2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFirewallPoliciesV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFirewallPoliciesV2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlowOperationResults(request: Operations.ListFlowOperationResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFlowOperationResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the results of a specific flow operation. Flow operations let you manage the flows tracked in the flow table, also known as the firewall table. A flow is network traffic that is monitored by a firewall, either by stateful or stateless rules. For traffic to be considered part of a flow, it must share Destination, DestinationPort, Direction, Protocol, Source, and SourcePort.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFlowOperationResults({
    xAmzTarget: XAmzTargetListFlowOperationResults.NetworkFirewall20201112ListFlowOperationResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFlowOperationResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFlowOperationResults({
    xAmzTarget: XAmzTargetListFlowOperationResults.NetworkFirewall20201112ListFlowOperationResults,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFlowOperationResults](src/models/xamz-target-list-flow-operation-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFlowOperationResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFlowOperationResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFlowOperationResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFlowOperationResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFlowOperations(request: Operations.ListFlowOperationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListFlowOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the request scope by specifying the operation type or Availability Zone associated with a firewall's flow operations. Flow operations let you manage the flows tracked in the flow table, also known as the firewall table. A flow is network traffic that is monitored by a firewall, either by stateful or stateless rules. For traffic to be considered part of a flow, it must share Destination, DestinationPort, Direction, Protocol, Source, and SourcePort.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listFlowOperations({
    xAmzTarget: XAmzTargetListFlowOperations.NetworkFirewall20201112ListFlowOperations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListFlowOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listFlowOperations({ xAmzTarget: XAmzTargetListFlowOperations.NetworkFirewall20201112ListFlowOperations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFlowOperations](src/models/xamz-target-list-flow-operations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listFlowOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListFlowOperationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listFlowOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListFlowOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAnalysisReport(request: Operations.StartAnalysisReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartAnalysisReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a traffic analysis report for the timeframe and traffic type you specify. For information on the contents of a traffic analysis report, see AnalysisReport.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startAnalysisReport({
    xAmzTarget: XAmzTargetStartAnalysisReport.NetworkFirewall20201112StartAnalysisReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartAnalysisReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startAnalysisReport({
    xAmzTarget: XAmzTargetStartAnalysisReport.NetworkFirewall20201112StartAnalysisReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartAnalysisReport](src/models/xamz-target-start-analysis-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startAnalysisReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartAnalysisReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startAnalysisReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartAnalysisReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startFlowCapture(request: Operations.StartFlowCaptureRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartFlowCaptureError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins capturing the flows in a firewall, according to the filters you define. Captures are similar, but not identical to snapshots. Capture operations provide visibility into flows that are not closed and are tracked by a firewall's flow table. Unlike snapshots, captures are a time-boxed view. A flow is network traffic that is monitored by a firewall, either by stateful or stateless rules. For traffic to be considered part of a flow, it must share Destination, DestinationPort, Direction, Protocol, Source, and SourcePort. To avoid encountering operation limits, you should avoid starting captures with broad filters, like wide IP ranges. Instead, we recommend you define more specific criteria with FlowFilters, like narrow IP ranges, ports, or protocols.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startFlowCapture({
    xAmzTarget: XAmzTargetStartFlowCapture.NetworkFirewall20201112StartFlowCapture,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartFlowCaptureError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startFlowCapture({ xAmzTarget: XAmzTargetStartFlowCapture.NetworkFirewall20201112StartFlowCapture })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartFlowCapture](src/models/xamz-target-start-flow-capture.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startFlowCapture(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartFlowCaptureError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startFlowCapture(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartFlowCaptureError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startFlowFlush(request: Operations.StartFlowFlushRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartFlowFlushError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Begins the flushing of traffic from the firewall, according to the filters you define. When the operation starts, impacted flows are temporarily marked as timed out before the Suricata engine prunes, or flushes, the flows from the firewall table. While the flush completes, impacted flows are processed as midstream traffic. This may result in a temporary increase in midstream traffic metrics. We recommend that you double check your stream exception policy before you perform a flush operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startFlowFlush({
    xAmzTarget: XAmzTargetStartFlowFlush.NetworkFirewall20201112StartFlowFlush,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartFlowFlushError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startFlowFlush({ xAmzTarget: XAmzTargetStartFlowFlush.NetworkFirewall20201112StartFlowFlush })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartFlowFlush](src/models/xamz-target-start-flow-flush.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startFlowFlush(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartFlowFlushError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startFlowFlush(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartFlowFlushError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAvailabilityZoneChangeProtection(request: Operations.UpdateAvailabilityZoneChangeProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateAvailabilityZoneChangeProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the AvailabilityZoneChangeProtection setting for a transit gateway-attached firewall. When enabled, this setting prevents accidental changes to the firewall's Availability Zone configuration. This helps protect against disrupting traffic flow in production environments. When enabled, you must disable this protection before using AssociateAvailabilityZones or DisassociateAvailabilityZones to modify the firewall's Availability Zone configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateAvailabilityZoneChangeProtection({
    xAmzTarget:
      XAmzTargetUpdateAvailabilityZoneChangeProtection.NetworkFirewall20201112UpdateAvailabilityZoneChangeProtection,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateAvailabilityZoneChangeProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateAvailabilityZoneChangeProtection({
    xAmzTarget:
      XAmzTargetUpdateAvailabilityZoneChangeProtection.NetworkFirewall20201112UpdateAvailabilityZoneChangeProtection,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAvailabilityZoneChangeProtection](src/models/xamz-target-update-availability-zone-change-protection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateAvailabilityZoneChangeProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateAvailabilityZoneChangeProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateAvailabilityZoneChangeProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateAvailabilityZoneChangeProtectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFirewallAnalysisSettings(request: Operations.UpdateFirewallAnalysisSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateFirewallAnalysisSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables specific types of firewall analysis on a specific firewall you define.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateFirewallAnalysisSettings({
    xAmzTarget:
      XAmzTargetUpdateFirewallAnalysisSettings.NetworkFirewall20201112UpdateFirewallAnalysisSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateFirewallAnalysisSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateFirewallAnalysisSettings({
    xAmzTarget:
      XAmzTargetUpdateFirewallAnalysisSettings.NetworkFirewall20201112UpdateFirewallAnalysisSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateFirewallAnalysisSettings](src/models/xamz-target-update-firewall-analysis-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateFirewallAnalysisSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateFirewallAnalysisSettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateFirewallAnalysisSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateFirewallAnalysisSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxyRuleGroupPriorities(request: Operations.UpdateProxyRuleGroupPrioritiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateProxyRuleGroupPrioritiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates proxy rule group priorities within a proxy configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateProxyRuleGroupPriorities({
    xAmzTarget:
      XAmzTargetUpdateProxyRuleGroupPriorities.NetworkFirewall20201112UpdateProxyRuleGroupPriorities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateProxyRuleGroupPrioritiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateProxyRuleGroupPriorities({
    xAmzTarget:
      XAmzTargetUpdateProxyRuleGroupPriorities.NetworkFirewall20201112UpdateProxyRuleGroupPriorities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxyRuleGroupPriorities](src/models/xamz-target-update-proxy-rule-group-priorities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateProxyRuleGroupPriorities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateProxyRuleGroupPrioritiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateProxyRuleGroupPriorities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateProxyRuleGroupPrioritiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxyRulePriorities(request: Operations.UpdateProxyRulePrioritiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateProxyRulePrioritiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates proxy rule priorities within a proxy rule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateProxyRulePriorities({
    xAmzTarget: XAmzTargetUpdateProxyRulePriorities.NetworkFirewall20201112UpdateProxyRulePriorities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateProxyRulePrioritiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateProxyRulePriorities({
    xAmzTarget: XAmzTargetUpdateProxyRulePriorities.NetworkFirewall20201112UpdateProxyRulePriorities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxyRulePriorities](src/models/xamz-target-update-proxy-rule-priorities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateProxyRulePriorities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateProxyRulePrioritiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateProxyRulePriorities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateProxyRulePrioritiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxySettings(request: Operations.UpdateProxySettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateProxySettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the proxy listener configuration of a proxy mode firewall. Proxy mode firewalls are created with NoSourcePreservation set to TRUE. Use this operation to change the ports and protocols on which the firewall's proxy listens for traffic.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateProxySettings({
    xAmzTarget: XAmzTargetUpdateProxySettings.NetworkFirewall20201112UpdateProxySettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateProxySettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateProxySettings({
    xAmzTarget: XAmzTargetUpdateProxySettings.NetworkFirewall20201112UpdateProxySettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxySettings](src/models/xamz-target-update-proxy-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateProxySettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateProxySettingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateProxySettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateProxySettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProxyApi

> Source: [ProxyApi](src/resources/proxy-api.ts)

<details>
<summary><code>createProxy(request: ProxyApi.CreateProxyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyApi.CreateProxyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Network Firewall Proxy Attaches a Proxy configuration to a NAT Gateway. To manage a proxy's tags, use the standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To retrieve information about proxies, use ListProxies and DescribeProxy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyApi.createProxy({
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyApi.NetworkFirewall20201112CreateProxy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyApi.CreateProxyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyApi
  .createProxy({ xAmzTarget: XAmzTargetAwsNetworkFirewallProxyApi.NetworkFirewall20201112CreateProxy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallProxyApi](src/models/xamz-target-aws-network-firewall-proxy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyApi.createProxy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyApi.CreateProxyError](src/resources/proxy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyApi.createProxy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyApi.CreateProxyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProxy(request: ProxyApi.DeleteProxyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyApi.DeleteProxyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Proxy. Detaches a Proxy configuration from a NAT Gateway.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyApi.deleteProxy({ xAmzTarget: XAmzTargetDeleteProxy.NetworkFirewall20201112DeleteProxy });
} catch (err) {
  // TODO: Handle 'err' of type ProxyApi.DeleteProxyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyApi
  .deleteProxy({ xAmzTarget: XAmzTargetDeleteProxy.NetworkFirewall20201112DeleteProxy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProxy](src/models/xamz-target-delete-proxy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyApi.deleteProxy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyApi.DeleteProxyError](src/resources/proxy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyApi.deleteProxy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyApi.DeleteProxyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProxy(request: ProxyApi.DescribeProxyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyApi.DescribeProxyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified proxy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyApi.describeProxy({
    xAmzTarget: XAmzTargetDescribeProxy.NetworkFirewall20201112DescribeProxy,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyApi.DescribeProxyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyApi
  .describeProxy({ xAmzTarget: XAmzTargetDescribeProxy.NetworkFirewall20201112DescribeProxy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeProxy](src/models/xamz-target-describe-proxy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyApi.describeProxy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyApi.DescribeProxyError](src/resources/proxy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyApi.describeProxy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyApi.DescribeProxyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProxies(request: ProxyApi.ListProxiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyApi.ListProxiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the proxies that you have defined. Depending on your setting for max results and the number of proxies, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyApi.listProxies({ xAmzTarget: XAmzTargetListProxies.NetworkFirewall20201112ListProxies });
} catch (err) {
  // TODO: Handle 'err' of type ProxyApi.ListProxiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyApi
  .listProxies({ xAmzTarget: XAmzTargetListProxies.NetworkFirewall20201112ListProxies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProxies](src/models/xamz-target-list-proxies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyApi.listProxies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyApi.ListProxiesError](src/resources/proxy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyApi.listProxies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyApi.ListProxiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxy(request: ProxyApi.UpdateProxyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyApi.UpdateProxyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified proxy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyApi.updateProxy({ xAmzTarget: XAmzTargetUpdateProxy.NetworkFirewall20201112UpdateProxy });
} catch (err) {
  // TODO: Handle 'err' of type ProxyApi.UpdateProxyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyApi
  .updateProxy({ xAmzTarget: XAmzTargetUpdateProxy.NetworkFirewall20201112UpdateProxy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxy](src/models/xamz-target-update-proxy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyApi.updateProxy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyApi.UpdateProxyError](src/resources/proxy-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyApi.updateProxy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyApi.UpdateProxyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProxyConfigurationApi

> Source: [ProxyConfigurationApi](src/resources/proxy-configuration-api.ts)

<details>
<summary><code>createProxyConfiguration(request: ProxyConfigurationApi.CreateProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyConfigurationApi.CreateProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Network Firewall ProxyConfiguration A Proxy Configuration defines the monitoring and protection behavior for a Proxy. The details of the behavior are defined in the rule groups that you add to your configuration. To manage a proxy configuration's tags, use the standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To retrieve information about proxies, use ListProxyConfigurations and DescribeProxyConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyConfigurationApi.createProxyConfiguration({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallProxyConfigurationApi.NetworkFirewall20201112CreateProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyConfigurationApi.CreateProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyConfigurationApi
  .createProxyConfiguration({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallProxyConfigurationApi.NetworkFirewall20201112CreateProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallProxyConfigurationApi](src/models/xamz-target-aws-network-firewall-proxy-configuration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyConfigurationApi.createProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyConfigurationApi.CreateProxyConfigurationError](src/resources/proxy-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyConfigurationApi.createProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyConfigurationApi.CreateProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProxyConfiguration(request: ProxyConfigurationApi.DeleteProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyConfigurationApi.DeleteProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified ProxyConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyConfigurationApi.deleteProxyConfiguration({
    xAmzTarget: XAmzTargetDeleteProxyConfiguration.NetworkFirewall20201112DeleteProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyConfigurationApi.DeleteProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyConfigurationApi
  .deleteProxyConfiguration({
    xAmzTarget: XAmzTargetDeleteProxyConfiguration.NetworkFirewall20201112DeleteProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProxyConfiguration](src/models/xamz-target-delete-proxy-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyConfigurationApi.deleteProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyConfigurationApi.DeleteProxyConfigurationError](src/resources/proxy-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyConfigurationApi.deleteProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyConfigurationApi.DeleteProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProxyConfiguration(request: ProxyConfigurationApi.DescribeProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyConfigurationApi.DescribeProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified proxy configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyConfigurationApi.describeProxyConfiguration({
    xAmzTarget: XAmzTargetDescribeProxyConfiguration.NetworkFirewall20201112DescribeProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyConfigurationApi.DescribeProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyConfigurationApi
  .describeProxyConfiguration({
    xAmzTarget: XAmzTargetDescribeProxyConfiguration.NetworkFirewall20201112DescribeProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeProxyConfiguration](src/models/xamz-target-describe-proxy-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyConfigurationApi.describeProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyConfigurationApi.DescribeProxyConfigurationError](src/resources/proxy-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyConfigurationApi.describeProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyConfigurationApi.DescribeProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProxyConfigurations(request: ProxyConfigurationApi.ListProxyConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyConfigurationApi.ListProxyConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the proxy configuration that you have defined. Depending on your setting for max results and the number of proxy configurations, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyConfigurationApi.listProxyConfigurations({
    xAmzTarget: XAmzTargetListProxyConfigurations.NetworkFirewall20201112ListProxyConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyConfigurationApi.ListProxyConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyConfigurationApi
  .listProxyConfigurations({
    xAmzTarget: XAmzTargetListProxyConfigurations.NetworkFirewall20201112ListProxyConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProxyConfigurations](src/models/xamz-target-list-proxy-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyConfigurationApi.listProxyConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyConfigurationApi.ListProxyConfigurationsError](src/resources/proxy-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyConfigurationApi.listProxyConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyConfigurationApi.ListProxyConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxyConfiguration(request: ProxyConfigurationApi.UpdateProxyConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyConfigurationApi.UpdateProxyConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified proxy configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyConfigurationApi.updateProxyConfiguration({
    xAmzTarget: XAmzTargetUpdateProxyConfiguration.NetworkFirewall20201112UpdateProxyConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyConfigurationApi.UpdateProxyConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyConfigurationApi
  .updateProxyConfiguration({
    xAmzTarget: XAmzTargetUpdateProxyConfiguration.NetworkFirewall20201112UpdateProxyConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxyConfiguration](src/models/xamz-target-update-proxy-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyConfigurationApi.updateProxyConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyConfigurationApi.UpdateProxyConfigurationError](src/resources/proxy-configuration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyConfigurationApi.updateProxyConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyConfigurationApi.UpdateProxyConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProxyRuleApi

> Source: [ProxyRuleApi](src/resources/proxy-rule-api.ts)

<details>
<summary><code>createProxyRules(request: ProxyRuleApi.CreateProxyRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleApi.CreateProxyRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates Network Firewall ProxyRule resources. Attaches new proxy rule(s) to an existing proxy rule group. To retrieve information about individual proxy rules, use DescribeProxyRuleGroup and DescribeProxyRule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleApi.createProxyRules({
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleApi.NetworkFirewall20201112CreateProxyRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleApi.CreateProxyRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleApi
  .createProxyRules({
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleApi.NetworkFirewall20201112CreateProxyRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallProxyRuleApi](src/models/xamz-target-aws-network-firewall-proxy-rule-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleApi.createProxyRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleApi.CreateProxyRulesError](src/resources/proxy-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleApi.createProxyRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleApi.CreateProxyRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProxyRules(request: ProxyRuleApi.DeleteProxyRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleApi.DeleteProxyRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified ProxyRule(s). currently attached to a ProxyRuleGroup

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleApi.deleteProxyRules({
    xAmzTarget: XAmzTargetDeleteProxyRules.NetworkFirewall20201112DeleteProxyRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleApi.DeleteProxyRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleApi
  .deleteProxyRules({ xAmzTarget: XAmzTargetDeleteProxyRules.NetworkFirewall20201112DeleteProxyRules })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProxyRules](src/models/xamz-target-delete-proxy-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleApi.deleteProxyRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleApi.DeleteProxyRulesError](src/resources/proxy-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleApi.deleteProxyRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleApi.DeleteProxyRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProxyRule(request: ProxyRuleApi.DescribeProxyRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleApi.DescribeProxyRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified proxy configuration for the specified proxy rule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleApi.describeProxyRule({
    xAmzTarget: XAmzTargetDescribeProxyRule.NetworkFirewall20201112DescribeProxyRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleApi.DescribeProxyRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleApi
  .describeProxyRule({ xAmzTarget: XAmzTargetDescribeProxyRule.NetworkFirewall20201112DescribeProxyRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeProxyRule](src/models/xamz-target-describe-proxy-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleApi.describeProxyRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleApi.DescribeProxyRuleError](src/resources/proxy-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleApi.describeProxyRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleApi.DescribeProxyRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProxyRule(request: ProxyRuleApi.UpdateProxyRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleApi.UpdateProxyRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of the specified proxy rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleApi.updateProxyRule({
    xAmzTarget: XAmzTargetUpdateProxyRule.NetworkFirewall20201112UpdateProxyRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleApi.UpdateProxyRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleApi
  .updateProxyRule({ xAmzTarget: XAmzTargetUpdateProxyRule.NetworkFirewall20201112UpdateProxyRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProxyRule](src/models/xamz-target-update-proxy-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleApi.updateProxyRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleApi.UpdateProxyRuleError](src/resources/proxy-rule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleApi.updateProxyRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleApi.UpdateProxyRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProxyRuleGroupApi

> Source: [ProxyRuleGroupApi](src/resources/proxy-rule-group-api.ts)

<details>
<summary><code>createProxyRuleGroup(request: ProxyRuleGroupApi.CreateProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleGroupApi.CreateProxyRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Network Firewall ProxyRuleGroup Collections of related proxy filtering rules. Rule groups help you manage and reuse sets of rules across multiple proxy configurations. To manage a proxy rule group's tags, use the standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To retrieve information about proxy rule groups, use ListProxyRuleGroups and DescribeProxyRuleGroup. To retrieve information about individual proxy rules, use DescribeProxyRuleGroup and DescribeProxyRule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleGroupApi.createProxyRuleGroup({
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleGroupApi.NetworkFirewall20201112CreateProxyRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleGroupApi.CreateProxyRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleGroupApi
  .createProxyRuleGroup({
    xAmzTarget: XAmzTargetAwsNetworkFirewallProxyRuleGroupApi.NetworkFirewall20201112CreateProxyRuleGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallProxyRuleGroupApi](src/models/xamz-target-aws-network-firewall-proxy-rule-group-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleGroupApi.createProxyRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleGroupApi.CreateProxyRuleGroupError](src/resources/proxy-rule-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleGroupApi.createProxyRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleGroupApi.CreateProxyRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProxyRuleGroup(request: ProxyRuleGroupApi.DeleteProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleGroupApi.DeleteProxyRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified ProxyRuleGroup.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleGroupApi.deleteProxyRuleGroup({
    xAmzTarget: XAmzTargetDeleteProxyRuleGroup.NetworkFirewall20201112DeleteProxyRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleGroupApi.DeleteProxyRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleGroupApi
  .deleteProxyRuleGroup({
    xAmzTarget: XAmzTargetDeleteProxyRuleGroup.NetworkFirewall20201112DeleteProxyRuleGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProxyRuleGroup](src/models/xamz-target-delete-proxy-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleGroupApi.deleteProxyRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleGroupApi.DeleteProxyRuleGroupError](src/resources/proxy-rule-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleGroupApi.deleteProxyRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleGroupApi.DeleteProxyRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProxyRuleGroup(request: ProxyRuleGroupApi.DescribeProxyRuleGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleGroupApi.DescribeProxyRuleGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data objects for the specified proxy rule group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleGroupApi.describeProxyRuleGroup({
    xAmzTarget: XAmzTargetDescribeProxyRuleGroup.NetworkFirewall20201112DescribeProxyRuleGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleGroupApi.DescribeProxyRuleGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleGroupApi
  .describeProxyRuleGroup({
    xAmzTarget: XAmzTargetDescribeProxyRuleGroup.NetworkFirewall20201112DescribeProxyRuleGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeProxyRuleGroup](src/models/xamz-target-describe-proxy-rule-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleGroupApi.describeProxyRuleGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleGroupApi.DescribeProxyRuleGroupError](src/resources/proxy-rule-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleGroupApi.describeProxyRuleGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleGroupApi.DescribeProxyRuleGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProxyRuleGroups(request: ProxyRuleGroupApi.ListProxyRuleGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProxyRuleGroupApi.ListProxyRuleGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the proxy rule groups that you have defined. Depending on your setting for max results and the number of proxy rule groups, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.proxyRuleGroupApi.listProxyRuleGroups({
    xAmzTarget: XAmzTargetListProxyRuleGroups.NetworkFirewall20201112ListProxyRuleGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProxyRuleGroupApi.ListProxyRuleGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.proxyRuleGroupApi
  .listProxyRuleGroups({
    xAmzTarget: XAmzTargetListProxyRuleGroups.NetworkFirewall20201112ListProxyRuleGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProxyRuleGroups](src/models/xamz-target-list-proxy-rule-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.proxyRuleGroupApi.listProxyRuleGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProxyRuleGroupApi.ListProxyRuleGroupsError](src/resources/proxy-rule-group-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.proxyRuleGroupApi.listProxyRuleGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProxyRuleGroupApi.ListProxyRuleGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VpcEndpointAssociationApi

> Source: [VpcEndpointAssociationApi](src/resources/vpc-endpoint-association-api.ts)

<details>
<summary><code>createVpcEndpointAssociation(request: VpcEndpointAssociationApi.CreateVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VpcEndpointAssociationApi.CreateVpcEndpointAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a firewall endpoint for an Network Firewall firewall. This type of firewall endpoint is independent of the firewall endpoints that you specify in the Firewall itself, and you define it in addition to those endpoints after the firewall has been created. You can define a VPC endpoint association using a different VPC than the one you used in the firewall specifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.vpcEndpointAssociationApi.createVpcEndpointAssociation({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi.NetworkFirewall20201112CreateVpcEndpointAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type VpcEndpointAssociationApi.CreateVpcEndpointAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcEndpointAssociationApi
  .createVpcEndpointAssociation({
    xAmzTarget:
      XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi.NetworkFirewall20201112CreateVpcEndpointAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsNetworkFirewallVpcEndpointAssociationApi](src/models/xamz-target-aws-network-firewall-vpc-endpoint-association-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcEndpointAssociationApi.createVpcEndpointAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VpcEndpointAssociationApi.CreateVpcEndpointAssociationError](src/resources/vpc-endpoint-association-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcEndpointAssociationApi.createVpcEndpointAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VpcEndpointAssociationApi.CreateVpcEndpointAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteVpcEndpointAssociation(request: VpcEndpointAssociationApi.DeleteVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified VpcEndpointAssociation. You can check whether an endpoint association is in use by reviewing the route tables for the Availability Zones where you have the endpoint subnet mapping. You can retrieve the subnet mapping by calling DescribeVpcEndpointAssociation. You define and update the route tables through Amazon VPC. As needed, update the route tables for the Availability Zone to remove the firewall endpoint for the association. When the route tables no longer use the firewall endpoint, you can remove the endpoint association safely.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.vpcEndpointAssociationApi.deleteVpcEndpointAssociation({
    xAmzTarget: XAmzTargetDeleteVpcEndpointAssociation.NetworkFirewall20201112DeleteVpcEndpointAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcEndpointAssociationApi
  .deleteVpcEndpointAssociation({
    xAmzTarget: XAmzTargetDeleteVpcEndpointAssociation.NetworkFirewall20201112DeleteVpcEndpointAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteVpcEndpointAssociation](src/models/xamz-target-delete-vpc-endpoint-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcEndpointAssociationApi.deleteVpcEndpointAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError](src/resources/vpc-endpoint-association-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcEndpointAssociationApi.deleteVpcEndpointAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VpcEndpointAssociationApi.DeleteVpcEndpointAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeVpcEndpointAssociation(request: VpcEndpointAssociationApi.DescribeVpcEndpointAssociationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the data object for the specified VPC endpoint association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.vpcEndpointAssociationApi.describeVpcEndpointAssociation({
    xAmzTarget:
      XAmzTargetDescribeVpcEndpointAssociation.NetworkFirewall20201112DescribeVpcEndpointAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcEndpointAssociationApi
  .describeVpcEndpointAssociation({
    xAmzTarget:
      XAmzTargetDescribeVpcEndpointAssociation.NetworkFirewall20201112DescribeVpcEndpointAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeVpcEndpointAssociation](src/models/xamz-target-describe-vpc-endpoint-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcEndpointAssociationApi.describeVpcEndpointAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError](src/resources/vpc-endpoint-association-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcEndpointAssociationApi.describeVpcEndpointAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VpcEndpointAssociationApi.DescribeVpcEndpointAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVpcEndpointAssociations(request: VpcEndpointAssociationApi.ListVpcEndpointAssociationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, VpcEndpointAssociationApi.ListVpcEndpointAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the metadata for the VPC endpoint associations that you have defined. If you specify a fireawll, this returns only the endpoint associations for that firewall. Depending on your setting for max results and the number of associations, a single call might not return the full list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.vpcEndpointAssociationApi.listVpcEndpointAssociations({
    xAmzTarget: XAmzTargetListVpcEndpointAssociations.NetworkFirewall20201112ListVpcEndpointAssociations,
  });
} catch (err) {
  // TODO: Handle 'err' of type VpcEndpointAssociationApi.ListVpcEndpointAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vpcEndpointAssociationApi
  .listVpcEndpointAssociations({
    xAmzTarget: XAmzTargetListVpcEndpointAssociations.NetworkFirewall20201112ListVpcEndpointAssociations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListVpcEndpointAssociations](src/models/xamz-target-list-vpc-endpoint-associations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vpcEndpointAssociationApi.listVpcEndpointAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[VpcEndpointAssociationApi.ListVpcEndpointAssociationsError](src/resources/vpc-endpoint-association-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vpcEndpointAssociationApi.listVpcEndpointAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, VpcEndpointAssociationApi.ListVpcEndpointAssociationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonNetworkFirewallError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

