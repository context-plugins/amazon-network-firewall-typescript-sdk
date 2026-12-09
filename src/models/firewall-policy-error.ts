import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type FirewallPolicyError = {
  /**
   * The error code identifies the type of error. Valid values are the following:
   * DNS_FIREWALL_RULE_GROUP_UNAVAILABLE – The Amazon Route 53 Resolver DNS Firewall rule group that
   * resolved IP validation references is unavailable, for example, because it was deleted or is no
   * longer accessible from your account. Update the rule group ID or remove the resolved IP
   * validation configuration. ROUTE53_RESOLVED_IP_VALIDATION_MISSING – An associated stateful rule
   * group uses the aws_route_53_resolved_domain keyword, but the policy doesn't have resolved IP
   * validation configured. The affected rules are inactive u
   */
  code: Code;
  /** A description of the error and how to resolve it. */
  message: string;
  /**
   * The ID of the resource that the error relates to, when applicable. For example, for
   * DNS_FIREWALL_RULE_GROUP_UNAVAILABLE this is the Amazon Route 53 Resolver DNS Firewall rule
   * group ID.
   */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyErrorSchema: Schema<FirewallPolicyError> = s.object<FirewallPolicyError>(
  {
    code: codeSchema,
    message: s.string(),
    resourceId: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      message: "Message",
      resourceId: "ResourceId",
    },
  },
  { additionalProperties: s.json() },
);
