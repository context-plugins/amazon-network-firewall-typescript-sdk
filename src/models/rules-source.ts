import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rulesSourceListSchema, type RulesSourceList } from "./rules-source-list.js";
import { statefulRuleSchema, type StatefulRule } from "./stateful-rule.js";
import {
  statelessRulesAndCustomActionsSchema,
  type StatelessRulesAndCustomActions,
} from "./stateless-rules-and-custom-actions.js";

export type RulesSource = {
  /**
   * Stateful inspection criteria, provided in Suricata compatible rules. Suricata is an open-source
   * threat detection framework that includes a standard rule-based language for network traffic
   * inspection. These rules contain the inspection criteria and the action to take for traffic that
   * matches the criteria, so this type of rule group doesn't have a separate action setting. You
   * can't use the priority keyword if the RuleOrder option in StatefulRuleOptions is set to
   * STRICT_ORDER.
   */
  rulesString?: string;
  rulesSourceList?: RulesSourceList;
  /**
   * An array of individual stateful rules inspection criteria to be used together in a stateful
   * rule group. Use this option to specify simple Suricata rules with protocol, source and
   * destination, ports, direction, and rule options. For information about the Suricata Rules
   * format, see Rules Format on the Suricata website.
   */
  statefulRules?: StatefulRule[];
  statelessRulesAndCustomActions?: StatelessRulesAndCustomActions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesSourceSchema: Schema<RulesSource> = s.object<RulesSource>(
  {
    rulesString: s.optional(s.string()),
    rulesSourceList: s.optional(s.lazy(() => rulesSourceListSchema)),
    statefulRules: s.optional(s.array(s.lazy(() => statefulRuleSchema))),
    statelessRulesAndCustomActions: s.optional(s.lazy(() => statelessRulesAndCustomActionsSchema)),
    _keysMap: {
      rulesString: "RulesString",
      rulesSourceList: "RulesSourceList",
      statefulRules: "StatefulRules",
      statelessRulesAndCustomActions: "StatelessRulesAndCustomActions",
    },
  },
  { additionalProperties: s.json() },
);
