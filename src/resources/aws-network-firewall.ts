import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAssociateSubnetsSchema,
  type XAmzTargetAssociateSubnets,
} from "../models/xamz-target-associate-subnets.js";
import {
  xAmzTargetCreateFirewallPolicySchema,
  type XAmzTargetCreateFirewallPolicy,
} from "../models/xamz-target-create-firewall-policy.js";
import {
  xAmzTargetCreateFirewallSchema,
  type XAmzTargetCreateFirewall,
} from "../models/xamz-target-create-firewall.js";
import {
  xAmzTargetCreateRuleGroupSchema,
  type XAmzTargetCreateRuleGroup,
} from "../models/xamz-target-create-rule-group.js";
import {
  xAmzTargetCreateTlsInspectionConfigurationSchema,
  type XAmzTargetCreateTlsInspectionConfiguration,
} from "../models/xamz-target-create-tls-inspection-configuration.js";
import {
  xAmzTargetDeleteFirewallPolicySchema,
  type XAmzTargetDeleteFirewallPolicy,
} from "../models/xamz-target-delete-firewall-policy.js";
import {
  xAmzTargetDeleteFirewallSchema,
  type XAmzTargetDeleteFirewall,
} from "../models/xamz-target-delete-firewall.js";
import {
  xAmzTargetDeleteResourcePolicySchema,
  type XAmzTargetDeleteResourcePolicy,
} from "../models/xamz-target-delete-resource-policy.js";
import {
  xAmzTargetDeleteRuleGroupSchema,
  type XAmzTargetDeleteRuleGroup,
} from "../models/xamz-target-delete-rule-group.js";
import {
  xAmzTargetDeleteTlsInspectionConfigurationSchema,
  type XAmzTargetDeleteTlsInspectionConfiguration,
} from "../models/xamz-target-delete-tls-inspection-configuration.js";
import {
  xAmzTargetDescribeFirewallPolicySchema,
  type XAmzTargetDescribeFirewallPolicy,
} from "../models/xamz-target-describe-firewall-policy.js";
import {
  xAmzTargetDescribeFirewallSchema,
  type XAmzTargetDescribeFirewall,
} from "../models/xamz-target-describe-firewall.js";
import {
  xAmzTargetDescribeLoggingConfigurationSchema,
  type XAmzTargetDescribeLoggingConfiguration,
} from "../models/xamz-target-describe-logging-configuration.js";
import {
  xAmzTargetDescribeResourcePolicySchema,
  type XAmzTargetDescribeResourcePolicy,
} from "../models/xamz-target-describe-resource-policy.js";
import {
  xAmzTargetDescribeRuleGroupMetadataSchema,
  type XAmzTargetDescribeRuleGroupMetadata,
} from "../models/xamz-target-describe-rule-group-metadata.js";
import {
  xAmzTargetDescribeRuleGroupSchema,
  type XAmzTargetDescribeRuleGroup,
} from "../models/xamz-target-describe-rule-group.js";
import {
  xAmzTargetDescribeTlsInspectionConfigurationSchema,
  type XAmzTargetDescribeTlsInspectionConfiguration,
} from "../models/xamz-target-describe-tls-inspection-configuration.js";
import {
  xAmzTargetDisassociateSubnetsSchema,
  type XAmzTargetDisassociateSubnets,
} from "../models/xamz-target-disassociate-subnets.js";
import {
  xAmzTargetListFirewallPoliciesSchema,
  type XAmzTargetListFirewallPolicies,
} from "../models/xamz-target-list-firewall-policies.js";
import {
  xAmzTargetListFirewallsSchema,
  type XAmzTargetListFirewalls,
} from "../models/xamz-target-list-firewalls.js";
import {
  xAmzTargetListRuleGroupsSchema,
  type XAmzTargetListRuleGroups,
} from "../models/xamz-target-list-rule-groups.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListTlsInspectionConfigurationsSchema,
  type XAmzTargetListTlsInspectionConfigurations,
} from "../models/xamz-target-list-tls-inspection-configurations.js";
import {
  xAmzTargetPutResourcePolicySchema,
  type XAmzTargetPutResourcePolicy,
} from "../models/xamz-target-put-resource-policy.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateFirewallDeleteProtectionSchema,
  type XAmzTargetUpdateFirewallDeleteProtection,
} from "../models/xamz-target-update-firewall-delete-protection.js";
import {
  xAmzTargetUpdateFirewallDescriptionSchema,
  type XAmzTargetUpdateFirewallDescription,
} from "../models/xamz-target-update-firewall-description.js";
import {
  xAmzTargetUpdateFirewallEncryptionConfigurationSchema,
  type XAmzTargetUpdateFirewallEncryptionConfiguration,
} from "../models/xamz-target-update-firewall-encryption-configuration.js";
import {
  xAmzTargetUpdateFirewallPolicyChangeProtectionSchema,
  type XAmzTargetUpdateFirewallPolicyChangeProtection,
} from "../models/xamz-target-update-firewall-policy-change-protection.js";
import {
  xAmzTargetUpdateFirewallPolicySchema,
  type XAmzTargetUpdateFirewallPolicy,
} from "../models/xamz-target-update-firewall-policy.js";
import {
  xAmzTargetUpdateLoggingConfigurationSchema,
  type XAmzTargetUpdateLoggingConfiguration,
} from "../models/xamz-target-update-logging-configuration.js";
import {
  xAmzTargetUpdateRuleGroupSchema,
  type XAmzTargetUpdateRuleGroup,
} from "../models/xamz-target-update-rule-group.js";
import {
  xAmzTargetUpdateSubnetChangeProtectionSchema,
  type XAmzTargetUpdateSubnetChangeProtection,
} from "../models/xamz-target-update-subnet-change-protection.js";
import {
  xAmzTargetUpdateTlsInspectionConfigurationSchema,
  type XAmzTargetUpdateTlsInspectionConfiguration,
} from "../models/xamz-target-update-tls-inspection-configuration.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsNetworkFirewall {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Firewall Policy
   *
   * @remarks
   * Associates a FirewallPolicy to a Firewall. A firewall policy defines how to monitor and manage
   * your VPC network traffic, using a collection of inspection rule groups and other settings. Each
   * firewall requires one firewall policy association, and you can use the same firewall policy for
   * multiple firewalls.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.AssociateFirewallPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateFirewallPolicy(
    request: AwsNetworkFirewall.AssociateFirewallPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.AssociateFirewallPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateFirewallPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.AssociateFirewallPolicyError,
      },
      options,
    );
  }

  /**
   * Associate Subnets
   *
   * @remarks
   * Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet
   * for each of the Availability Zones that the VPC spans. This request creates an Network Firewall
   * firewall endpoint in each of the subnets. To enable the firewall's protections, you must also
   * modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic
   * that's coming into and going out of the zone through the firewall endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.AssociateSubnetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateSubnets(
    request: AwsNetworkFirewall.AssociateSubnetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.AssociateSubnetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateSubnetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.AssociateSubnetsError,
      },
      options,
    );
  }

  /**
   * Create Firewall
   *
   * @remarks
   * Creates an Network Firewall Firewall and accompanying FirewallStatus for a VPC. The firewall
   * defines the configuration settings for an Network Firewall firewall. The settings that you can
   * define at creation include the firewall policy, the subnets in your VPC to use for the firewall
   * endpoints, and any tags that are attached to the firewall Amazon Web Services resource. After
   * you create a firewall, you can provide additional settings, like the logging configuration. To
   * update the settings for a firewall, you use the operations that apply to the settings
   * themselves, for example UpdateLoggingConfiguration, AssociateSubnets, and
   * UpdateFirewallDeleteProtection. To manage a firewall's tags, use the standard Amazon Web
   * Services resource tagging operations, ListTagsForResource, TagResource, and UntagResource. To
   * retrieve information about firewalls, use ListFirewalls and DescribeFirewall. To generate a
   * report on the last 30 days of traffic monitored by a firewall, use StartAnalysisReport.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.CreateFirewallError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFirewall(
    request: AwsNetworkFirewall.CreateFirewallRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.CreateFirewallError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFirewall"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFirewallSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.CreateFirewallError,
      },
      options,
    );
  }

  /**
   * Create Firewall Policy
   *
   * @remarks
   * Creates the firewall policy for the firewall according to the specifications. An Network
   * Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and
   * stateful rule groups and other settings. You can use one firewall policy for multiple
   * firewalls.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.CreateFirewallPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFirewallPolicy(
    request: AwsNetworkFirewall.CreateFirewallPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.CreateFirewallPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFirewallPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateFirewallPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.CreateFirewallPolicyError,
      },
      options,
    );
  }

  /**
   * Create Rule Group
   *
   * @remarks
   * Creates the specified stateless or stateful rule group, which includes the rules for network
   * traffic inspection, a capacity setting, and tags. You provide your rule group specification in
   * your request using either RuleGroup or Rules.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.CreateRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRuleGroup(
    request: AwsNetworkFirewall.CreateRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.CreateRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.CreateRuleGroupError,
      },
      options,
    );
  }

  /**
   * Create TLSInspection Configuration
   *
   * @remarks
   * Creates an Network Firewall TLS inspection configuration. Network Firewall uses TLS inspection
   * configurations to decrypt your firewall's inbound and outbound SSL/TLS traffic. After
   * decryption, Network Firewall inspects the traffic according to your firewall policy's stateful
   * rules, and then re-encrypts it before sending it to its destination. You can enable inspection
   * of your firewall's inbound traffic, outbound traffic, or both. To use TLS inspection with your
   * firewall, you must first import or provision certificates using ACM, create a TLS inspection
   * configuration, add that configuration to a new firewall policy, and then associate that policy
   * with your firewall. To update the settings for a TLS inspection configuration, use
   * UpdateTLSInspectionConfiguration. To manage a TLS inspection configuration's tags, use the
   * standard Amazon Web Services resource tagging operations, ListTagsForResource, TagResource, and
   * UntagResource. To retrieve information about TLS inspection configurations, use
   * ListTLSInspectionConfigurations and DescribeTLSInspectionConfiguration. For more information
   * about TLS inspection configurations, see Inspecting SSL/TLS traffic with TLS inspection
   * configurations
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.CreateTlsInspectionConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTlsInspectionConfiguration(
    request: AwsNetworkFirewall.CreateTlsInspectionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.CreateTlsInspectionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTLSInspectionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateTlsInspectionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.CreateTlsInspectionConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Firewall
   *
   * @remarks
   * Deletes the specified Firewall and its FirewallStatus. This operation requires the firewall's
   * DeleteProtection flag to be FALSE. You can't revert this operation. You can check whether a
   * firewall is in use by reviewing the route tables for the Availability Zones where you have
   * firewall subnet mappings. Retrieve the subnet mappings by calling DescribeFirewall. You define
   * and update the route tables through Amazon VPC. As needed, update the route tables for the
   * zones to remove the firewall endpoints. When the route tables no longer use the firewall
   * endpoints, you can remove the firewall safely. To delete a firewall, remove the delete
   * protection if you need to using UpdateFirewallDeleteProtection, then delete the firewall by
   * calling DeleteFirewall.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DeleteFirewallError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFirewall(
    request: AwsNetworkFirewall.DeleteFirewallRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DeleteFirewallError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFirewall"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFirewallSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DeleteFirewallError,
      },
      options,
    );
  }

  /**
   * Delete Firewall Policy
   *
   * @remarks
   * Deletes the specified FirewallPolicy.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DeleteFirewallPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFirewallPolicy(
    request: AwsNetworkFirewall.DeleteFirewallPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DeleteFirewallPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFirewallPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFirewallPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DeleteFirewallPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Resource Policy
   *
   * @remarks
   * Deletes a resource policy that you created in a PutResourcePolicy request.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DeleteResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteResourcePolicy(
    request: AwsNetworkFirewall.DeleteResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DeleteResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DeleteResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Delete Rule Group
   *
   * @remarks
   * Deletes the specified RuleGroup.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DeleteRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRuleGroup(
    request: AwsNetworkFirewall.DeleteRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DeleteRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DeleteRuleGroupError,
      },
      options,
    );
  }

  /**
   * Delete TLSInspection Configuration
   *
   * @remarks
   * Deletes the specified TLSInspectionConfiguration.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DeleteTlsInspectionConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTlsInspectionConfiguration(
    request: AwsNetworkFirewall.DeleteTlsInspectionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DeleteTlsInspectionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTLSInspectionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteTlsInspectionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DeleteTlsInspectionConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Firewall
   *
   * @remarks
   * Returns the data objects for the specified firewall.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeFirewallError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFirewall(
    request: AwsNetworkFirewall.DescribeFirewallRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeFirewallError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFirewall"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFirewallSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeFirewallError,
      },
      options,
    );
  }

  /**
   * Describe Firewall Policy
   *
   * @remarks
   * Returns the data objects for the specified firewall policy.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeFirewallPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFirewallPolicy(
    request: AwsNetworkFirewall.DescribeFirewallPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeFirewallPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFirewallPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFirewallPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeFirewallPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Logging Configuration
   *
   * @remarks
   * Returns the logging configuration for the specified firewall.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeLoggingConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLoggingConfiguration(
    request: AwsNetworkFirewall.DescribeLoggingConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeLoggingConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Resource Policy
   *
   * @remarks
   * Retrieves a resource policy that you created in a PutResourcePolicy request.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeResourcePolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeResourcePolicy(
    request: AwsNetworkFirewall.DescribeResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Describe Rule Group
   *
   * @remarks
   * Returns the data objects for the specified rule group.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRuleGroup(
    request: AwsNetworkFirewall.DescribeRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeRuleGroupError,
      },
      options,
    );
  }

  /**
   * Describe Rule Group Metadata
   *
   * @remarks
   * High-level information about a rule group, returned by operations like create and describe. You
   * can use the information provided in the metadata to retrieve and manage a rule group. You can
   * retrieve all objects for a rule group by calling DescribeRuleGroup.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeRuleGroupMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRuleGroupMetadata(
    request: AwsNetworkFirewall.DescribeRuleGroupMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeRuleGroupMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRuleGroupMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRuleGroupMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeRuleGroupMetadataError,
      },
      options,
    );
  }

  /**
   * Describe TLSInspection Configuration
   *
   * @remarks
   * Returns the data objects for the specified TLS inspection configuration.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DescribeTlsInspectionConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTlsInspectionConfiguration(
    request: AwsNetworkFirewall.DescribeTlsInspectionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DescribeTlsInspectionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTLSInspectionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTlsInspectionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DescribeTlsInspectionConfigurationError,
      },
      options,
    );
  }

  /**
   * Disassociate Subnets
   *
   * @remarks
   * Removes the specified subnet associations from the firewall. This removes the firewall
   * endpoints from the subnets and removes any network filtering protections that the endpoints
   * were providing.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.DisassociateSubnetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateSubnets(
    request: AwsNetworkFirewall.DisassociateSubnetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.DisassociateSubnetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateSubnetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.DisassociateSubnetsError,
      },
      options,
    );
  }

  /**
   * List Firewall Policies
   *
   * @remarks
   * Retrieves the metadata for the firewall policies that you have defined. Depending on your
   * setting for max results and the number of firewall policies, a single call might not return the
   * full list.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.ListFirewallPoliciesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFirewallPolicies(
    request: AwsNetworkFirewall.ListFirewallPoliciesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.ListFirewallPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFirewallPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFirewallPoliciesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.ListFirewallPoliciesError,
      },
      options,
    );
  }

  /**
   * List Firewalls
   *
   * @remarks
   * Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers
   * in your request, this returns only the firewalls for those VPCs. Depending on your setting for
   * max results and the number of firewalls, a single call might not return the full list.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.ListFirewallsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFirewalls(
    request: AwsNetworkFirewall.ListFirewallsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.ListFirewallsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFirewalls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFirewallsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.ListFirewallsError,
      },
      options,
    );
  }

  /**
   * List Rule Groups
   *
   * @remarks
   * Retrieves the metadata for the rule groups that you have defined. Depending on your setting for
   * max results and the number of rule groups, a single call might not return the full list.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.ListRuleGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRuleGroups(
    request: AwsNetworkFirewall.ListRuleGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.ListRuleGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRuleGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRuleGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.ListRuleGroupsError,
      },
      options,
    );
  }

  /**
   * List TLSInspection Configurations
   *
   * @remarks
   * Retrieves the metadata for the TLS inspection configurations that you have defined. Depending
   * on your setting for max results and the number of TLS inspection configurations, a single call
   * might not return the full list.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.ListTlsInspectionConfigurationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTlsInspectionConfigurations(
    request: AwsNetworkFirewall.ListTlsInspectionConfigurationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.ListTlsInspectionConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTLSInspectionConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListTlsInspectionConfigurationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.ListTlsInspectionConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Retrieves the tags associated with the specified resource. Tags are key:value pairs that you
   * can use to categorize and manage your resources, for purposes like billing. For example, you
   * might set the tag key to "customer" and the value to the customer name or ID. You can specify
   * one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource. You
   * can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls,
   * firewall policies, and rule groups.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AwsNetworkFirewall.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Resource Policy
   *
   * @remarks
   * Creates or updates an IAM policy for your rule group, firewall policy, or firewall. Use this to
   * share these resources between accounts. This operation works in conjunction with the Amazon Web
   * Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall.
   * For information about using sharing with Network Firewall resources, see Sharing Network
   * Firewall resources in the Network Firewall Developer Guide. Use this operation to create or
   * update a resource policy for your Network Firewall rule group, firewall policy, or firewall. In
   * the resource policy, you specify the accounts that you want to share the Network Firewall
   * resource with and the operations that you want the accounts to be able to perform. When you add
   * an account in the resource policy, you then run the following Resource Access Manager (RAM)
   * operations to access and accept the shared resource. GetResourceShareInvitations - Returns the
   * Amazon Resource Names (ARNs) of the resource share invitations. AcceptResourceShareInvitation -
   * Accepts the share invitation for a specified resource share. For additional information about
   * resource sharing using RAM, see Resource Access Manager User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.PutResourcePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putResourcePolicy(
    request: AwsNetworkFirewall.PutResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.PutResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.PutResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to
   * categorize and manage your resources, for purposes like billing. For example, you might set the
   * tag key to "customer" and the value to the customer name or ID. You can specify one or more
   * tags to add to each Amazon Web Services resource, up to 50 tags for a resource. You can tag the
   * Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall
   * policies, and rule groups.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AwsNetworkFirewall.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the tags with the specified keys from the specified resource. Tags are key:value pairs
   * that you can use to categorize and manage your resources, for purposes like billing. For
   * example, you might set the tag key to "customer" and the value to the customer name or ID. You
   * can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a
   * resource. You can manage tags for the Amazon Web Services resources that you manage through
   * Network Firewall: firewalls, firewall policies, and rule groups.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UntagResourceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AwsNetworkFirewall.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Firewall Delete Protection
   *
   * @remarks
   * Modifies the flag, DeleteProtection, which indicates whether it is possible to delete the
   * firewall. If the flag is set to TRUE, the firewall is protected against deletion. This setting
   * helps protect against accidentally deleting a firewall that's in use.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateFirewallDeleteProtectionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallDeleteProtection(
    request: AwsNetworkFirewall.UpdateFirewallDeleteProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallDeleteProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallDeleteProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFirewallDeleteProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateFirewallDeleteProtectionError,
      },
      options,
    );
  }

  /**
   * Update Firewall Description
   *
   * @remarks
   * Modifies the description for the specified firewall. Use the description to help you identify
   * the firewall when you're working with it.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateFirewallDescriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallDescription(
    request: AwsNetworkFirewall.UpdateFirewallDescriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallDescriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallDescription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFirewallDescriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateFirewallDescriptionError,
      },
      options,
    );
  }

  /**
   * Update Firewall Encryption Configuration
   *
   * @remarks
   * A complex type that contains settings for encryption of your firewall resources.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallEncryptionConfiguration(
    request: AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallEncryptionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFirewallEncryptionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateFirewallEncryptionConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Firewall Policy
   *
   * @remarks
   * Updates the properties of the specified firewall policy.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateFirewallPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallPolicy(
    request: AwsNetworkFirewall.UpdateFirewallPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFirewallPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateFirewallPolicyError,
      },
      options,
    );
  }

  /**
   * Update Firewall Policy Change Protection
   *
   * @remarks
   * Modifies the flag, ChangeProtection, which indicates whether it is possible to change the
   * firewall. If the flag is set to TRUE, the firewall is protected from changes. This setting
   * helps protect against accidentally changing a firewall that's in use.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallPolicyChangeProtection(
    request: AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallPolicyChangeProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFirewallPolicyChangeProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateFirewallPolicyChangeProtectionError,
      },
      options,
    );
  }

  /**
   * Update Logging Configuration
   *
   * @remarks
   * Sets the logging configuration for the specified firewall. To change the logging configuration,
   * retrieve the LoggingConfiguration by calling DescribeLoggingConfiguration, then change it and
   * provide the modified object to this update call. You must change the logging configuration one
   * LogDestinationConfig at a time inside the retrieved LoggingConfiguration object. You can
   * perform only one of the following actions in any call to UpdateLoggingConfiguration: Create a
   * new log destination object by adding a single LogDestinationConfig array element to
   * LogDestinationConfigs. Delete a log destination object by removing a single
   * LogDestinationConfig array element from LogDestinationConfigs. Change the LogDestination
   * setting in a single LogDestinationConfig array element. You can't change the LogDestinationType
   * or LogType in a LogDestinationConfig. To change these settings, delete the existing
   * LogDestinationConfig object and create a new one, using two separate calls to this update
   * operation.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateLoggingConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLoggingConfiguration(
    request: AwsNetworkFirewall.UpdateLoggingConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateLoggingConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLoggingConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateLoggingConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateLoggingConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Rule Group
   *
   * @remarks
   * Updates the rule settings for the specified rule group. You use a rule group by reference in
   * one or more firewall policies. When you modify a rule group, you modify all firewall policies
   * that use the rule group. To update a rule group, first call DescribeRuleGroup to retrieve the
   * current RuleGroup object, update the object as needed, and then provide the updated object to
   * this call.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateRuleGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRuleGroup(
    request: AwsNetworkFirewall.UpdateRuleGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateRuleGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRuleGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRuleGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateRuleGroupError,
      },
      options,
    );
  }

  /**
   * Update Subnet Change Protection
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateSubnetChangeProtectionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSubnetChangeProtection(
    request: AwsNetworkFirewall.UpdateSubnetChangeProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateSubnetChangeProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSubnetChangeProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateSubnetChangeProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateSubnetChangeProtectionError,
      },
      options,
    );
  }

  /**
   * Update TLSInspection Configuration
   *
   * @remarks
   * Updates the TLS inspection configuration settings for the specified TLS inspection
   * configuration. You use a TLS inspection configuration by referencing it in one or more firewall
   * policies. When you modify a TLS inspection configuration, you modify all firewall policies that
   * use the TLS inspection configuration. To update a TLS inspection configuration, first call
   * DescribeTLSInspectionConfiguration to retrieve the current TLSInspectionConfiguration object,
   * update the object as needed, and then provide the updated object to this call.
   *
   * @returns Success
   *
   * @throws {@link AwsNetworkFirewall.UpdateTlsInspectionConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTlsInspectionConfiguration(
    request: AwsNetworkFirewall.UpdateTlsInspectionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsNetworkFirewall.UpdateTlsInspectionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTLSInspectionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateTlsInspectionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsNetworkFirewall.UpdateTlsInspectionConfigurationError,
      },
      options,
    );
  }
}

export namespace AwsNetworkFirewall {
  export type AssociateFirewallPolicyRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class AssociateFirewallPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateFirewallPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AssociateSubnetsRequestParams = {
    xAmzTarget: XAmzTargetAssociateSubnets;
  };

  export class AssociateSubnetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSubnetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateFirewallRequestParams = {
    xAmzTarget: XAmzTargetCreateFirewall;
  };

  export class CreateFirewallError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFirewallError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateFirewallPolicyRequestParams = {
    xAmzTarget: XAmzTargetCreateFirewallPolicy;
  };

  export class CreateFirewallPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFirewallPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetCreateRuleGroup;
  };

  export class CreateRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateTlsInspectionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetCreateTlsInspectionConfiguration;
  };

  export class CreateTlsInspectionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTlsInspectionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFirewallRequestParams = {
    xAmzTarget: XAmzTargetDeleteFirewall;
  };

  export class DeleteFirewallError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFirewallError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFirewallPolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteFirewallPolicy;
  };

  export class DeleteFirewallPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFirewallPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetDeleteResourcePolicy;
  };

  export class DeleteResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteRuleGroup;
  };

  export class DeleteRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTlsInspectionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDeleteTlsInspectionConfiguration;
  };

  export class DeleteTlsInspectionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTlsInspectionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFirewallRequestParams = {
    xAmzTarget: XAmzTargetDescribeFirewall;
  };

  export class DescribeFirewallError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFirewallError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFirewallPolicyRequestParams = {
    xAmzTarget: XAmzTargetDescribeFirewallPolicy;
  };

  export class DescribeFirewallPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFirewallPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoggingConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeLoggingConfiguration;
  };

  export class DescribeLoggingConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoggingConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetDescribeResourcePolicy;
  };

  export class DescribeResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetDescribeRuleGroup;
  };

  export class DescribeRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuleGroupMetadataRequestParams = {
    xAmzTarget: XAmzTargetDescribeRuleGroupMetadata;
  };

  export class DescribeRuleGroupMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuleGroupMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTlsInspectionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeTlsInspectionConfiguration;
  };

  export class DescribeTlsInspectionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTlsInspectionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateSubnetsRequestParams = {
    xAmzTarget: XAmzTargetDisassociateSubnets;
  };

  export class DisassociateSubnetsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSubnetsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFirewallPoliciesRequestParams = {
    xAmzTarget: XAmzTargetListFirewallPolicies;
  };

  export class ListFirewallPoliciesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFirewallPoliciesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFirewallsRequestParams = {
    xAmzTarget: XAmzTargetListFirewalls;
  };

  export class ListFirewallsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFirewallsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRuleGroupsRequestParams = {
    xAmzTarget: XAmzTargetListRuleGroups;
  };

  export class ListRuleGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListRuleGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTlsInspectionConfigurationsRequestParams = {
    xAmzTarget: XAmzTargetListTlsInspectionConfigurations;
  };

  export class ListTlsInspectionConfigurationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTlsInspectionConfigurationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetPutResourcePolicy;
  };

  export class PutResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutResourcePolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallDeleteProtectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallDeleteProtection;
  };

  export class UpdateFirewallDeleteProtectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallDeleteProtectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallDescriptionRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallDescription;
  };

  export class UpdateFirewallDescriptionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallDescriptionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallEncryptionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallEncryptionConfiguration;
  };

  export class UpdateFirewallEncryptionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallEncryptionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallPolicyRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallPolicy;
  };

  export class UpdateFirewallPolicyError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallPolicyError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallPolicyChangeProtectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallPolicyChangeProtection;
  };

  export class UpdateFirewallPolicyChangeProtectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallPolicyChangeProtectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLoggingConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateLoggingConfiguration;
  };

  export class UpdateLoggingConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLoggingConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRuleGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateRuleGroup;
  };

  export class UpdateRuleGroupError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRuleGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSubnetChangeProtectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateSubnetChangeProtection;
  };

  export class UpdateSubnetChangeProtectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubnetChangeProtectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTlsInspectionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetUpdateTlsInspectionConfiguration;
  };

  export class UpdateTlsInspectionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTlsInspectionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
