import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters the results to show only rule groups with the specified subscription status. Use this to
 * find subscribed or unsubscribed rule groups.
 */
export const SubscriptionStatus = {
  NotSubscribed: "NOT_SUBSCRIBED",
  Subscribed: "SUBSCRIBED",
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus] | (string & {});

export const subscriptionStatusSchema: EnumSchema<SubscriptionStatus> =
  s.enumOf<SubscriptionStatus>(SubscriptionStatus);
