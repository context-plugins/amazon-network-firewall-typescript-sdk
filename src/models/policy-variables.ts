import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSetSchema, type IpSet } from "./ip-set.js";

export type PolicyVariables = {
  /**
   * The IPv4 or IPv6 addresses in CIDR notation to use for the Suricata HOME_NET variable. If your
   * firewall uses an inspection VPC, you might want to override the HOME_NET variable with the
   * CIDRs of your home networks. If you don't override HOME_NET with your own CIDRs, Network
   * Firewall by default uses the CIDR of your inspection VPC.
   */
  ruleVariables?: Record<string, IpSet>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyVariablesSchema: Schema<PolicyVariables> = s.object<PolicyVariables>(
  {
    ruleVariables: s.optional(
      s.record(
        s.string(),
        s.lazy(() => ipSetSchema),
      ),
    ),
    _keysMap: {
      ruleVariables: "RuleVariables",
    },
  },
  { additionalProperties: s.json() },
);
