import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generatedRulesTypeSchema, type GeneratedRulesType } from "./generated-rules-type.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type RulesSourceList = {
  /**
   * The domains that you want to inspect for in your traffic flows. Valid domain specifications are
   * the following: Explicit names. For example, abc.example.com matches only the domain
   * abc.example.com. Names that use a domain wildcard, which you indicate with an initial '.'. For
   * example,.example.com matches example.com and matches all subdomains of example.com, such as
   * abc.example.com and www.example.com.
   */
  targets: string[];
  /**
   * The types of matching to perform against the domains in Targets. You can specify any
   * combination of the following: AWS_ROUTE_53_RESOLVED_DOMAIN – Match the domain against the
   * domain that the Amazon Route 53 Resolver resolved the connection's destination IP address for.
   * HTTP_HOST – Match the domain against the Host header of HTTP traffic. TLS_SNI – Match the
   * domain against the Server Name Indication (SNI) of HTTPS traffic. AWS_ROUTE_53_RESOLVED_DOMAIN
   * matches on how the destination IP address was resolved, rather than on the domain that the
   * client asserts in its TLS SNI or HTTP Host header. Thi
   */
  targetTypes: TargetType[];
  /**
   * Whether you want to apply allow, reject, alert, or drop behavior to the domains in your target
   * list. When logging is enabled and you choose Alert, traffic that matches the domain
   * specifications generates an alert in the firewall's logs. Then, traffic either passes, is
   * rejected, or drops based on other rules in the firewall policy.
   */
  generatedRulesType: GeneratedRulesType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesSourceListSchema: Schema<RulesSourceList> = s.object<RulesSourceList>(
  {
    targets: s.array(s.string()),
    targetTypes: s.array(s.lazy(() => targetTypeSchema)),
    generatedRulesType: generatedRulesTypeSchema,
    _keysMap: {
      targets: "Targets",
      targetTypes: "TargetTypes",
      generatedRulesType: "GeneratedRulesType",
    },
  },
  { additionalProperties: s.json() },
);
