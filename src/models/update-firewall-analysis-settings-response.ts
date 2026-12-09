import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledAnalysisTypeSchema, type EnabledAnalysisType } from "./enabled-analysis-type.js";

export type UpdateFirewallAnalysisSettingsResponse = {
  /**
   * An optional setting indicating the specific traffic analysis types to enable on the firewall.
   */
  enabledAnalysisTypes?: EnabledAnalysisType[];
  /**
   * The Amazon Resource Name (ARN) of the firewall. You must specify the ARN or the name, and you
   * can specify both.
   */
  firewallArn?: string;
  /**
   * The descriptive name of the firewall. You can't change the name of a firewall after you create
   * it. You must specify the ARN or the name, and you can specify both.
   */
  firewallName?: string;
  /**
   * An optional token that you can use for optimistic locking. Network Firewall returns a token to
   * your requests that access the firewall. The token marks the state of the firewall resource at
   * the time of the request. To make an unconditional change to the firewall, omit the token in
   * your update request. Without the token, Network Firewall performs your updates regardless of
   * whether the firewall has changed since you last retrieved it. To make a conditional change to
   * the firewall, provide the token in your update request. Network Firewall uses the token to
   * ensure that the firewall hasn't changed s
   */
  updateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFirewallAnalysisSettingsResponseSchema: Schema<UpdateFirewallAnalysisSettingsResponse> =
  s.object<UpdateFirewallAnalysisSettingsResponse>(
    {
      enabledAnalysisTypes: s.optional(s.array(s.lazy(() => enabledAnalysisTypeSchema))),
      firewallArn: s.optional(s.string()),
      firewallName: s.optional(s.string()),
      updateToken: s.optional(s.string()),
      _keysMap: {
        enabledAnalysisTypes: "EnabledAnalysisTypes",
        firewallArn: "FirewallArn",
        firewallName: "FirewallName",
        updateToken: "UpdateToken",
      },
    },
    { additionalProperties: s.json() },
  );
