import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipSetSchema, type IpSet } from "./ip-set.js";
import { portSetSchema, type PortSet } from "./port-set.js";

export type RuleVariables = {
  /** A list of IP addresses and address ranges, in CIDR notation. */
  ipSets?: Record<string, IpSet>;
  /** A list of port ranges. */
  portSets?: Record<string, PortSet>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleVariablesSchema: Schema<RuleVariables> = s.object<RuleVariables>(
  {
    ipSets: s.optional(
      s.record(
        s.string(),
        s.lazy(() => ipSetSchema),
      ),
    ),
    portSets: s.optional(
      s.record(
        s.string(),
        s.lazy(() => portSetSchema),
      ),
    ),
    _keysMap: {
      ipSets: "IPSets",
      portSets: "PortSets",
    },
  },
  { additionalProperties: s.json() },
);
