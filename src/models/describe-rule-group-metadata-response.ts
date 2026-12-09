import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statefulRuleOptionsSchema, type StatefulRuleOptions } from "./stateful-rule-options.js";
import { typeStatefulSchema, type TypeStateful } from "./type-stateful.js";

export type DescribeRuleGroupMetadataResponse = {
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupArn: string;
  /**
   * The descriptive name of the rule group. You can't change the name of a rule group after you
   * create it. You must specify the ARN or the name, and you can specify both.
   */
  ruleGroupName: string;
  /** Returns the metadata objects for the specified rule group. */
  description?: string;
  /**
   * Indicates the type of the rule group. Valid values are: STATELESS - Stateless rules, for use in
   * a Classic Network Firewall policy. STATEFUL - Stateful rules, for use in a Classic Network
   * Firewall policy. FIREWALL - Firewall engine rules, for use in a Next Generation policy. IPS -
   * IPS engine rules, for use in a Next Generation policy. This setting is required for requests
   * that do not include the RuleGroupARN.
   */
  type?: TypeStateful;
  /**
   * The maximum operating resources that this rule group can use. Rule group capacity is fixed at
   * creation. When you update a rule group, you are limited to this capacity. When you reference a
   * rule group from a firewall policy, Network Firewall reserves this capacity for the rule group.
   * You can retrieve the capacity that would be required for a rule group before you create the
   * rule group by calling CreateRuleGroup with DryRun set to TRUE.
   */
  capacity?: number;
  statefulRuleOptions?: StatefulRuleOptions;
  /** A timestamp indicating when the rule group was last modified. */
  lastModifiedTime?: Date;
  /** The name of the Amazon Web Services Marketplace vendor that provides this rule group. */
  vendorName?: string;
  /** The unique identifier for the product listing associated with this rule group. */
  productId?: string;
  /** The display name of the product listing for this rule group. */
  listingName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleGroupMetadataResponseSchema: Schema<DescribeRuleGroupMetadataResponse> =
  s.object<DescribeRuleGroupMetadataResponse>(
    {
      ruleGroupArn: s.string(),
      ruleGroupName: s.string(),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeStatefulSchema)),
      capacity: s.optional(s.int()),
      statefulRuleOptions: s.optional(s.lazy(() => statefulRuleOptionsSchema)),
      lastModifiedTime: s.optional(s.dateTime()),
      vendorName: s.optional(s.string()),
      productId: s.optional(s.string()),
      listingName: s.optional(s.string()),
      _keysMap: {
        ruleGroupArn: "RuleGroupArn",
        ruleGroupName: "RuleGroupName",
        description: "Description",
        type: "Type",
        capacity: "Capacity",
        statefulRuleOptions: "StatefulRuleOptions",
        lastModifiedTime: "LastModifiedTime",
        vendorName: "VendorName",
        productId: "ProductId",
        listingName: "ListingName",
      },
    },
    { additionalProperties: s.json() },
  );
