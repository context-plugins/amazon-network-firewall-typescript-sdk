import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneMappingSchema, type AvailabilityZoneMapping } from "./availability-zone-mapping.js";
import { enabledAnalysisTypeSchema, type EnabledAnalysisType } from "./enabled-analysis-type.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { natGatewayMappingSchema, type NatGatewayMapping } from "./nat-gateway-mapping.js";
import { proxySettingsSchema, type ProxySettings } from "./proxy-settings.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";
import { tagSchema, type Tag } from "./tag.js";
import { vpcEndpointSchema, type VpcEndpoint } from "./vpc-endpoint.js";

export type Firewall = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it.
   */
  firewallName?: string;
  /** The Amazon Resource Name (ARN) of the firewall. */
  firewallArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the firewall policy. The relationship of firewall to firewall
   * policy is many to one. Each firewall requires one firewall policy association, and you can use
   * the same firewall policy for multiple firewalls.
   */
  firewallPolicyArn: string;
  /** The unique identifier of the VPC where the firewall is in use. */
  vpcId: string;
  /**
   * The primary public subnets that Network Firewall is using for the firewall. Network Firewall
   * creates a firewall endpoint in each subnet. Create a subnet mapping for each Availability Zone
   * where you want to use the firewall. These subnets are all defined for a single, primary VPC,
   * and each must belong to a different Availability Zone. Each of these subnets establishes the
   * availability of the firewall in its Availability Zone. In addition to these subnets, you can
   * define other endpoints for the firewall in VpcEndpointAssociation resources. You can define
   * these additional endpoints for any VPC, a
   */
  subnetMappings: SubnetMapping[];
  /**
   * A flag indicating whether it is possible to delete the firewall. A setting of TRUE indicates
   * that the firewall is protected against deletion. Use this setting to protect against
   * accidentally deleting a firewall that is in use. When you create a firewall, the operation
   * initializes this flag to TRUE.
   */
  deleteProtection?: boolean;
  /**
   * A setting indicating whether the firewall is protected against changes to the subnet
   * associations. Use this setting to protect against accidentally modifying the subnet
   * associations for a firewall that is in use. When you create a firewall, the operation
   * initializes this setting to TRUE.
   */
  subnetChangeProtection?: boolean;
  /**
   * A setting indicating whether the firewall is protected against a change to the firewall policy
   * association. Use this setting to protect against accidentally modifying the firewall policy for
   * a firewall that is in use. When you create a firewall, the operation initializes this setting
   * to TRUE.
   */
  firewallPolicyChangeProtection?: boolean;
  /** A description of the firewall. */
  description?: string;
  /** The unique identifier for the firewall. */
  firewallId: string;
  tags?: Tag[];
  encryptionConfiguration?: EncryptionConfiguration;
  /** The number of VpcEndpointAssociation resources that use this firewall. */
  numberOfAssociations?: number;
  /**
   * An optional setting indicating the specific traffic analysis types to enable on the firewall.
   */
  enabledAnalysisTypes?: EnabledAnalysisType[];
  /**
   * The unique identifier of the transit gateway associated with this firewall. This field is only
   * present for transit gateway-attached firewalls.
   */
  transitGatewayId?: string;
  /**
   * The Amazon Web Services account ID that owns the transit gateway. This may be different from
   * the firewall owner's account ID when using a shared transit gateway.
   */
  transitGatewayOwnerAccountId?: string;
  /**
   * The Availability Zones where the firewall endpoints are created for a transit gateway-attached
   * firewall. Each mapping specifies an Availability Zone where the firewall processes traffic.
   */
  availabilityZoneMappings?: AvailabilityZoneMapping[];
  /**
   * A setting indicating whether the firewall is protected against changes to its Availability Zone
   * configuration. When set to TRUE, you must first disable this protection before adding or
   * removing Availability Zones.
   */
  availabilityZoneChangeProtection?: boolean;
  /**
   * The NAT gateways that the firewall uses to proxy traffic. This is set for proxy mode firewalls,
   * where NoSourcePreservation is TRUE.
   */
  natGatewayMappings?: NatGatewayMapping[];
  proxySettings?: ProxySettings;
  /**
   * Indicates whether the firewall operates in proxy mode, in which the source IP address of the
   * traffic is not preserved. When this value is TRUE, the firewall proxies traffic through a NAT
   * gateway and uses the NAT gateway's IP address as the source for traffic reaching the
   * destination.
   */
  noSourcePreservation?: boolean;
  vpcEndpoint?: VpcEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallSchema: Schema<Firewall> = s.object<Firewall>(
  {
    firewallName: s.optional(s.string()),
    firewallArn: s.optional(s.string()),
    firewallPolicyArn: s.string(),
    vpcId: s.string(),
    subnetMappings: s.array(s.lazy(() => subnetMappingSchema)),
    deleteProtection: s.optional(s.boolean()),
    subnetChangeProtection: s.optional(s.boolean()),
    firewallPolicyChangeProtection: s.optional(s.boolean()),
    description: s.optional(s.string()),
    firewallId: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    numberOfAssociations: s.optional(s.int()),
    enabledAnalysisTypes: s.optional(s.array(s.lazy(() => enabledAnalysisTypeSchema))),
    transitGatewayId: s.optional(s.string()),
    transitGatewayOwnerAccountId: s.optional(s.string()),
    availabilityZoneMappings: s.optional(s.array(s.lazy(() => availabilityZoneMappingSchema))),
    availabilityZoneChangeProtection: s.optional(s.boolean()),
    natGatewayMappings: s.optional(s.array(s.lazy(() => natGatewayMappingSchema))),
    proxySettings: s.optional(s.lazy(() => proxySettingsSchema)),
    noSourcePreservation: s.optional(s.boolean()),
    vpcEndpoint: s.optional(s.lazy(() => vpcEndpointSchema)),
    _keysMap: {
      firewallName: "FirewallName",
      firewallArn: "FirewallArn",
      firewallPolicyArn: "FirewallPolicyArn",
      vpcId: "VpcId",
      subnetMappings: "SubnetMappings",
      deleteProtection: "DeleteProtection",
      subnetChangeProtection: "SubnetChangeProtection",
      firewallPolicyChangeProtection: "FirewallPolicyChangeProtection",
      description: "Description",
      firewallId: "FirewallId",
      tags: "Tags",
      encryptionConfiguration: "EncryptionConfiguration",
      numberOfAssociations: "NumberOfAssociations",
      enabledAnalysisTypes: "EnabledAnalysisTypes",
      transitGatewayId: "TransitGatewayId",
      transitGatewayOwnerAccountId: "TransitGatewayOwnerAccountId",
      availabilityZoneMappings: "AvailabilityZoneMappings",
      availabilityZoneChangeProtection: "AvailabilityZoneChangeProtection",
      natGatewayMappings: "NatGatewayMappings",
      proxySettings: "ProxySettings",
      noSourcePreservation: "NoSourcePreservation",
      vpcEndpoint: "VpcEndpoint",
    },
  },
  { additionalProperties: s.json() },
);
