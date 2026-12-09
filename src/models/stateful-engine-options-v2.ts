import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTimeoutsSchema, type FlowTimeouts } from "./flow-timeouts.js";
import {
  streamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2ApiSchema,
  type StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api,
} from "./stream-exception-policy-aws-network-firewall-firewall-policy-v2-api.js";

export type StatefulEngineOptionsV2 = {
  /**
   * How Network Firewall handles traffic on a network connection that breaks midstream. A Next
   * Generation policy supports DROP and REJECT. For more information, see Stream exception policy
   * options in your firewall policy in the Network Firewall Developer Guide.
   */
  streamExceptionPolicy?: StreamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2Api;
  flowTimeouts?: FlowTimeouts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statefulEngineOptionsV2Schema: Schema<StatefulEngineOptionsV2> =
  s.object<StatefulEngineOptionsV2>(
    {
      streamExceptionPolicy: s.optional(
        s.lazy(() => streamExceptionPolicyAwsNetworkFirewallFirewallPolicyV2ApiSchema),
      ),
      flowTimeouts: s.optional(s.lazy(() => flowTimeoutsSchema)),
      _keysMap: {
        streamExceptionPolicy: "StreamExceptionPolicy",
        flowTimeouts: "FlowTimeouts",
      },
    },
    { additionalProperties: s.json() },
  );
