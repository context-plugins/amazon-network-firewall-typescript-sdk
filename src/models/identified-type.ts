import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The types of rule configurations that Network Firewall analyzes your rule groups for. Network
 * Firewall analyzes stateless rule groups for the following types of rule configurations:
 * STATELESS_RULE_FORWARDING_ASYMMETRICALLY Cause: One or more stateless rules with the action pass
 * or forward are forwarding traffic asymmetrically. Specifically, the rule's set of source IP
 * addresses or their associated port numbers, don't match the set of destination IP addresses or
 * their associated port numbers. To mitigate: Make sure that there's an existing return path. For
 * example, if the rule allows traffic fr
 */
export const IdentifiedType = {
  StatelessRuleForwardingAsymmetrically: "STATELESS_RULE_FORWARDING_ASYMMETRICALLY",
  StatelessRuleContainsTcpFlags: "STATELESS_RULE_CONTAINS_TCP_FLAGS",
} as const;
export type IdentifiedType = (typeof IdentifiedType)[keyof typeof IdentifiedType] | (string & {});

export const identifiedTypeSchema: EnumSchema<IdentifiedType> = s.enumOf<IdentifiedType>(IdentifiedType);
