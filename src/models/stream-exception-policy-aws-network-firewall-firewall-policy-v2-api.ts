import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How Network Firewall handles traffic on a network connection that breaks midstream. A Next
 * Generation policy supports DROP and REJECT. For more information, see Stream exception policy
 * options in your firewall policy in the Network Firewall Developer Guide.
 */
export const StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api = {
  Drop: "DROP",
  Reject: "REJECT",
} as const;
export type StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api =
  | (typeof StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api)[keyof typeof StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api]
  | (string & {});

export const streamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2ApiSchema: EnumSchema<StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api> =
  s.enumOf<StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api>(
    StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api,
  );
