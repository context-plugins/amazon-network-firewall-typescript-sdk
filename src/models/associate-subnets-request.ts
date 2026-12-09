import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetMappingSchema, type SubnetMapping } from "./subnet-mapping.js";

export type AssociateSubnetsRequest = {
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
  /** The IDs of the subnets that you want to associate with the firewall. */
  subnetMappings: SubnetMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSubnetsRequestSchema: Schema<AssociateSubnetsRequest> =
  s.object<AssociateSubnetsRequest>(
    {
      updateToken: s.optional(s.string()),
      firewallArn: s.optional(s.string()),
      firewallName: s.optional(s.string()),
      subnetMappings: s.array(s.lazy(() => subnetMappingSchema)),
      _keysMap: {
        updateToken: "UpdateToken",
        firewallArn: "FirewallArn",
        firewallName: "FirewallName",
        subnetMappings: "SubnetMappings",
      },
    },
    { additionalProperties: s.json() },
  );
