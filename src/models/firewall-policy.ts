import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customActionSchema, type CustomAction } from "./custom-action.js";
import { policyVariablesSchema, type PolicyVariables } from "./policy-variables.js";
import {
  route53ResolvedIpValidationSchema,
  type Route53ResolvedIpValidation,
} from "./route53-resolved-ip-validation.js";
import { statefulEngineOptionsSchema, type StatefulEngineOptions } from "./stateful-engine-options.js";
import {
  statefulRuleGroupReferenceSchema,
  type StatefulRuleGroupReference,
} from "./stateful-rule-group-reference.js";
import {
  statelessRuleGroupReferenceSchema,
  type StatelessRuleGroupReference,
} from "./stateless-rule-group-reference.js";

export type FirewallPolicy = {
  /**
   * References to the stateless rule groups that are used in the policy. These define the matching
   * criteria in stateless rules.
   */
  statelessRuleGroupReferences?: StatelessRuleGroupReference[];
  /**
   * The actions to take on a packet if it doesn't match any of the stateless rules in the policy.
   * If you want non-matching packets to be forwarded for stateful inspection, specify
   * aws:forward_to_sfe. You must specify one of the standard actions: aws:pass, aws:drop, or
   * aws:forward_to_sfe. In addition, you can specify custom actions that are compatible with your
   * standard section choice. For example, you could specify ["aws:pass"] or you could specify
   * ["aws:pass", “customActionName”]. For information about compatibility, see the custom action
   * descriptions under CustomAction.
   */
  statelessDefaultActions: string[];
  /**
   * The actions to take on a fragmented UDP packet if it doesn't match any of the stateless rules
   * in the policy. Network Firewall only manages UDP packet fragments and silently drops packet
   * fragments for other protocols. If you want non-matching fragmented UDP packets to be forwarded
   * for stateful inspection, specify aws:forward_to_sfe. You must specify one of the standard
   * actions: aws:pass, aws:drop, or aws:forward_to_sfe. In addition, you can specify custom actions
   * that are compatible with your standard section choice. For example, you could specify
   * ["aws:pass"] or you could specify ["aws:pass",
   */
  statelessFragmentDefaultActions: string[];
  /**
   * The custom action definitions that are available for use in the firewall policy's
   * StatelessDefaultActions setting. You name each custom action that you define, and then you can
   * use it by name in your default actions specifications.
   */
  statelessCustomActions?: CustomAction[];
  /**
   * References to the stateful rule groups that are used in the policy. These define the inspection
   * criteria in stateful rules.
   */
  statefulRuleGroupReferences?: StatefulRuleGroupReference[];
  /**
   * The default actions to take on a packet that doesn't match any stateful rules. The stateful
   * default action is optional, and is only valid when using the strict rule order. Valid values of
   * the stateful default action: aws:drop_strict aws:drop_established aws:alert_strict
   * aws:alert_established aws:drop_established_app_layer aws:alert_established_app_layer
   * aws:drop_established_app_layer_to_server aws:alert_established_app_layer_to_server For more
   * information, see Strict evaluation order in the Network Firewall Developer Guide.
   */
  statefulDefaultActions?: string[];
  statefulEngineOptions?: StatefulEngineOptions;
  /** The Amazon Resource Name (ARN) of the TLS inspection configuration. */
  tlsInspectionConfigurationArn?: string;
  policyVariables?: PolicyVariables;
  /**
   * When true, prevents TCP and TLS packets from reaching destination servers until TLS Inspection
   * has evaluated Server Name Indication (SNI) rules. Requires an associated TLS Inspection
   * configuration.
   */
  enableTlsSessionHolding?: boolean;
  route53ResolvedIpValidation?: Route53ResolvedIpValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallPolicySchema: Schema<FirewallPolicy> = s.object<FirewallPolicy>(
  {
    statelessRuleGroupReferences: s.optional(s.array(s.lazy(() => statelessRuleGroupReferenceSchema))),
    statelessDefaultActions: s.array(s.string()),
    statelessFragmentDefaultActions: s.array(s.string()),
    statelessCustomActions: s.optional(s.array(s.lazy(() => customActionSchema))),
    statefulRuleGroupReferences: s.optional(s.array(s.lazy(() => statefulRuleGroupReferenceSchema))),
    statefulDefaultActions: s.optional(s.array(s.string())),
    statefulEngineOptions: s.optional(s.lazy(() => statefulEngineOptionsSchema)),
    tlsInspectionConfigurationArn: s.optional(s.string()),
    policyVariables: s.optional(s.lazy(() => policyVariablesSchema)),
    enableTlsSessionHolding: s.optional(s.boolean()),
    route53ResolvedIpValidation: s.optional(s.lazy(() => route53ResolvedIpValidationSchema)),
    _keysMap: {
      statelessRuleGroupReferences: "StatelessRuleGroupReferences",
      statelessDefaultActions: "StatelessDefaultActions",
      statelessFragmentDefaultActions: "StatelessFragmentDefaultActions",
      statelessCustomActions: "StatelessCustomActions",
      statefulRuleGroupReferences: "StatefulRuleGroupReferences",
      statefulDefaultActions: "StatefulDefaultActions",
      statefulEngineOptions: "StatefulEngineOptions",
      tlsInspectionConfigurationArn: "TLSInspectionConfigurationArn",
      policyVariables: "PolicyVariables",
      enableTlsSessionHolding: "EnableTLSSessionHolding",
      route53ResolvedIpValidation: "Route53ResolvedIPValidation",
    },
  },
  { additionalProperties: s.json() },
);
