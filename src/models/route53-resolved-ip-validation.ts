import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionRoute53ResolvedIpValidationSchema,
  type ActionRoute53ResolvedIpValidation,
} from "./action-route53-resolved-ip-validation.js";
import { addressSchema, type Address } from "./address.js";
import {
  dnsExpiryExceptionPolicySchema,
  type DnsExpiryExceptionPolicy,
} from "./dns-expiry-exception-policy.js";

export type Route53ResolvedIpValidation = {
  /**
   * The action that Network Firewall takes for a connection whose destination IP address fails
   * resolved IP validation. A destination IP address fails validation when the Route 53 Resolver
   * didn't return it in a DNS response in an associated VPC. Valid values are the following: ALERT
   * – Tags the matching connection in the firewall's flow logs without blocking it, when you enable
   * logging. Use this to observe the effect of resolved IP validation before you enforce it. DROP –
   * Silently blocks the connection without sending any response to the client. REJECT – Blocks the
   * connection and sends a TCP reset (
   */
  action: ActionRoute53ResolvedIpValidation;
  /**
   * The ID of the Route 53 Resolver DNS Firewall rule group that determines which VPCs' DNS
   * resolutions count for resolved IP validation. A destination IP address counts as resolved for a
   * domain only when the Route 53 Resolver returned it in a DNS response within a VPC that's
   * associated with this rule group. Associate the rule group with the VPCs that send traffic to
   * the firewall. The ID must match the pattern ^rslvr-frg-[0-9a-f]+$. It must also exist and be
   * accessible from your account. Network Firewall validates this when you create or update the
   * policy. Changing this value swaps the managed rul
   */
  dnsFirewallRuleGroupId: string;
  /**
   * The action that Network Firewall takes when the DNS resolution recorded for a destination IP
   * address has expired from the resolved IP cache. This applies when Network Firewall still sees
   * traffic to that IP address after the expiry. Network Firewall keeps a resolution for longer
   * than the DNS record's time to live (TTL). Valid values are the following: CONTINUE – Treats the
   * expired resolution as still valid and doesn't block the connection because of expiry. DROP –
   * Silently blocks traffic to the IP address after its resolution has expired, without sending any
   * response to the client. REJECT – Blo
   */
  dnsExpiryExceptionPolicy: DnsExpiryExceptionPolicy;
  /**
   * The destination IP address ranges that are exempt from the policy-level resolved IP check.
   * Network Firewall doesn't apply the Action in this configuration to a connection whose
   * destination falls in these ranges, even if the Route 53 Resolver didn't return that IP address
   * in an associated VPC. Specify each entry as an IPv4 or IPv6 address or CIDR range, up to 100
   * entries. This exemption applies only to the policy-level check. Stateful rules that use the
   * AWS_ROUTE_53_RESOLVED_DOMAIN target type or the aws_route_53_resolved_domain keyword still
   * evaluate connections to these destinations and match
   */
  bypassDestinationValidationIpRanges?: Address[];
  /**
   * The client source IP address ranges whose connections are subject to resolved IP validation.
   * Specify each entry as an IPv4 or IPv6 address or CIDR range, up to 100 entries. If you omit
   * this field, resolved IP validation applies to the CIDR ranges of the firewall's VPC and of any
   * additional VPCs attached to the firewall. Specifying an empty list is not the same as omitting
   * the field: an empty list means that Network Firewall doesn't validate any source addresses.
   * This scope applies to the policy-level check only. Stateful rules that use the
   * AWS_ROUTE_53_RESOLVED_DOMAIN target type or the aws_ro
   */
  sourceIpRanges?: Address[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const route53ResolvedIpValidationSchema: Schema<Route53ResolvedIpValidation> =
  s.object<Route53ResolvedIpValidation>(
    {
      action: actionRoute53ResolvedIpValidationSchema,
      dnsFirewallRuleGroupId: s.string(),
      dnsExpiryExceptionPolicy: dnsExpiryExceptionPolicySchema,
      bypassDestinationValidationIpRanges: s.optional(s.array(s.lazy(() => addressSchema))),
      sourceIpRanges: s.optional(s.array(s.lazy(() => addressSchema))),
      _keysMap: {
        action: "Action",
        dnsFirewallRuleGroupId: "DNSFirewallRuleGroupId",
        dnsExpiryExceptionPolicy: "DNSExpiryExceptionPolicy",
        bypassDestinationValidationIpRanges: "BypassDestinationValidationIPRanges",
        sourceIpRanges: "SourceIPRanges",
      },
    },
    { additionalProperties: s.json() },
  );
