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

export type CreateFirewallRequest = {
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it.
   */
  firewallName: string;
  /** The Amazon Resource Name (ARN) of the FirewallPolicy that you want to use for the firewall. */
  firewallPolicyArn: string;
  /**
   * The unique identifier of the VPC where Network Firewall should create the firewall. You can't
   * change this setting after you create the firewall.
   */
  vpcId?: string;
  /**
   * The public subnets to use for your Network Firewall firewalls. Each subnet must belong to a
   * different Availability Zone in the VPC. Network Firewall creates a firewall endpoint in each
   * subnet.
   */
  subnetMappings?: SubnetMapping[];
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
  /** The key:value pairs to associate with the resource. */
  tags?: Tag[];
  encryptionConfiguration?: EncryptionConfiguration;
  /**
   * An optional setting indicating the specific traffic analysis types to enable on the firewall.
   */
  enabledAnalysisTypes?: EnabledAnalysisType[];
  /**
   * Required when creating a transit gateway-attached firewall. The unique identifier of the
   * transit gateway to attach to this firewall. You can provide either a transit gateway from your
   * account or one that has been shared with you through Resource Access Manager. After creating
   * the firewall, you cannot change the transit gateway association. To use a different transit
   * gateway, you must create a new firewall. For information about creating firewalls, see
   * CreateFirewall. For specific guidance about transit gateway-attached firewalls, see
   * Considerations for transit gateway-attached firewalls in the
   */
  transitGatewayId?: string;
  /**
   * Required. The Availability Zones where you want to create firewall endpoints for a transit
   * gateway-attached firewall. You must specify at least one Availability Zone. Consider enabling
   * the firewall in every Availability Zone where you have workloads to maintain Availability Zone
   * isolation. You can modify Availability Zones later using AssociateAvailabilityZones or
   * DisassociateAvailabilityZones, but this may briefly disrupt traffic. The
   * AvailabilityZoneChangeProtection setting controls whether you can make these modifications.
   */
  availabilityZoneMappings?: AvailabilityZoneMapping[];
  /**
   * Optional. A setting indicating whether the firewall is protected against changes to its
   * Availability Zone configuration. When set to TRUE, you cannot add or remove Availability Zones
   * without first disabling this protection using UpdateAvailabilityZoneChangeProtection. Default
   * value: FALSE
   */
  availabilityZoneChangeProtection?: boolean;
  /**
   * The NAT gateways that the firewall uses to proxy traffic when NoSourcePreservation is TRUE.
   * Network Firewall attaches the firewall to each NAT gateway that you specify, so that egress
   * traffic is proxied through the NAT gateway.
   */
  natGatewayMappings?: NatGatewayMapping[];
  proxySettings?: ProxySettings;
  /**
   * Optional. Indicates whether the firewall operates in proxy mode, in which the source IP address
   * of the traffic is not preserved. When set to TRUE, the firewall proxies traffic through a NAT
   * gateway and the traffic reaching the destination uses the NAT gateway's IP address as the
   * source. When you set this to TRUE, you must specify NatGatewayMappings and VpcEndpoint instead
   * of a top-level VpcId and SubnetMappings. You can't change this setting after you create the
   * firewall. Default value: FALSE
   */
  noSourcePreservation?: boolean;
  vpcEndpoint?: VpcEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFirewallRequestSchema: Schema<CreateFirewallRequest> = s.object<CreateFirewallRequest>(
  {
    firewallName: s.string(),
    firewallPolicyArn: s.string(),
    vpcId: s.optional(s.string()),
    subnetMappings: s.optional(s.array(s.lazy(() => subnetMappingSchema))),
    deleteProtection: s.optional(s.boolean()),
    subnetChangeProtection: s.optional(s.boolean()),
    firewallPolicyChangeProtection: s.optional(s.boolean()),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    enabledAnalysisTypes: s.optional(s.array(s.lazy(() => enabledAnalysisTypeSchema))),
    transitGatewayId: s.optional(s.string()),
    availabilityZoneMappings: s.optional(s.array(s.lazy(() => availabilityZoneMappingSchema))),
    availabilityZoneChangeProtection: s.optional(s.boolean()),
    natGatewayMappings: s.optional(s.array(s.lazy(() => natGatewayMappingSchema))),
    proxySettings: s.optional(s.lazy(() => proxySettingsSchema)),
    noSourcePreservation: s.optional(s.boolean()),
    vpcEndpoint: s.optional(s.lazy(() => vpcEndpointSchema)),
    _keysMap: {
      firewallName: "FirewallName",
      firewallPolicyArn: "FirewallPolicyArn",
      vpcId: "VpcId",
      subnetMappings: "SubnetMappings",
      deleteProtection: "DeleteProtection",
      subnetChangeProtection: "SubnetChangeProtection",
      firewallPolicyChangeProtection: "FirewallPolicyChangeProtection",
      description: "Description",
      tags: "Tags",
      encryptionConfiguration: "EncryptionConfiguration",
      enabledAnalysisTypes: "EnabledAnalysisTypes",
      transitGatewayId: "TransitGatewayId",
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
