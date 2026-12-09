import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firewallDefaultActionSchema, type FirewallDefaultAction } from "./firewall-default-action.js";
import { firewallRuleGroupEntrySchema, type FirewallRuleGroupEntry } from "./firewall-rule-group-entry.js";
import { ipsRuleGroupEntrySchema, type IpsRuleGroupEntry } from "./ips-rule-group-entry.js";
import { policyModeSchema, type PolicyMode } from "./policy-mode.js";
import { policyVariablesSchema, type PolicyVariables } from "./policy-variables.js";
import {
  route53ResolvedIpValidationSchema,
  type Route53ResolvedIpValidation,
} from "./route53-resolved-ip-validation.js";
import { statefulEngineOptionsV2Schema, type StatefulEngineOptionsV2 } from "./stateful-engine-options-v2.js";

export type FirewallPolicyV2 = {
  /**
   * The firewall section of the policy—the rule groups that the firewall engine evaluates. Each
   * entry references an existing firewall engine rule group or embeds a rule group directly in the
   * policy, and each entry has a unique priority that sets its evaluation order within the section.
   */
  firewallRuleGroupEntries?: FirewallRuleGroupEntry[];
  /**
   * The IPS section of the policy—the rule groups that the IPS engine evaluates. Each entry
   * references an existing IPS engine rule group or embeds a rule group directly in the policy. IPS
   * section entries don't use a priority.
   */
  ipsRuleGroupEntries?: IpsRuleGroupEntry[];
  /**
   * Indicates whether the policy's engines enforce their verdicts or only report them. In ENFORCE
   * mode, the firewall engine and IPS engine apply their verdicts to traffic. In MONITOR mode, the
   * engines evaluate traffic and generate logs and metrics, but don't block traffic, so you can
   * observe how a policy would behave before you enforce it. For more information, see Next
   * Generation policies in the Network Firewall Developer Guide.
   */
  policyMode?: PolicyMode;
  /**
   * The action that the firewall engine takes on traffic that doesn't match any firewall engine
   * rule at a hook. The firewall engine is drop by default. You can set the default action to one
   * of the following: DROP - Block the traffic. ACCEPT - Allow the traffic. REJECT - Block the
   * traffic and send a TCP reset packet back to the client. ALERT - Allow the traffic and generate
   * an alert log for the traffic that reaches the default action at every hook. This is distinct
   * from setting the policy mode to MONITOR. For more information, see Next Generation policies in
   * the Network Firewall Developer Guide.
   */
  firewallDefaultAction?: FirewallDefaultAction;
  statefulEngineOptions?: StatefulEngineOptionsV2;
  /**
   * The Amazon Resource Name (ARN) of the TLS inspection configuration to use to decrypt traffic
   * for inspection. Next Generation policies support session holding only. For more information,
   * see Inspecting SSL/TLS traffic with TLS inspection configurations in the Network Firewall
   * Developer Guide.
   */
  tlsInspectionConfigurationArn?: string;
  policyVariables?: PolicyVariables;
  route53ResolvedIpValidation?: Route53ResolvedIpValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicyV2Schema: Schema<FirewallPolicyV2> = s.object<FirewallPolicyV2>(
  {
    firewallRuleGroupEntries: s.optional(s.array(s.lazy(() => firewallRuleGroupEntrySchema))),
    ipsRuleGroupEntries: s.optional(s.array(s.lazy(() => ipsRuleGroupEntrySchema))),
    policyMode: s.optional(s.lazy(() => policyModeSchema)),
    firewallDefaultAction: s.optional(s.lazy(() => firewallDefaultActionSchema)),
    statefulEngineOptions: s.optional(s.lazy(() => statefulEngineOptionsV2Schema)),
    tlsInspectionConfigurationArn: s.optional(s.string()),
    policyVariables: s.optional(s.lazy(() => policyVariablesSchema)),
    route53ResolvedIpValidation: s.optional(s.lazy(() => route53ResolvedIpValidationSchema)),
    _keysMap: {
      firewallRuleGroupEntries: "FirewallRuleGroupEntries",
      ipsRuleGroupEntries: "IpsRuleGroupEntries",
      policyMode: "PolicyMode",
      firewallDefaultAction: "FirewallDefaultAction",
      statefulEngineOptions: "StatefulEngineOptions",
      tlsInspectionConfigurationArn: "TLSInspectionConfigurationArn",
      policyVariables: "PolicyVariables",
      route53ResolvedIpValidation: "Route53ResolvedIPValidation",
    },
  },
  { additionalProperties: s.json() },
);
