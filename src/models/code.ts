import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The error code identifies the type of error. Valid values are the following:
 * DNS_FIREWALL_RULE_GROUP_UNAVAILABLE – The Amazon Route 53 Resolver DNS Firewall rule group that
 * resolved IP validation references is unavailable, for example, because it was deleted or is no
 * longer accessible from your account. Update the rule group ID or remove the resolved IP
 * validation configuration. ROUTE53_RESOLVED_IP_VALIDATION_MISSING – An associated stateful rule
 * group uses the aws_route_53_resolved_domain keyword, but the policy doesn't have resolved IP
 * validation configured. The affected rules are inactive u
 */
export const Code = {
  DnsFirewallRuleGroupUnavailable: "DNS_FIREWALL_RULE_GROUP_UNAVAILABLE",
  Route53ResolvedIpValidationMissing: "ROUTE53_RESOLVED_IP_VALIDATION_MISSING",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
