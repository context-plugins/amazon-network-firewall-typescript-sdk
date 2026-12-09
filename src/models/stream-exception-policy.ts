import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures how Network Firewall processes traffic when a network connection breaks midstream.
 * Network connections can break due to disruptions in external networks or within the firewall
 * itself. DROP - Network Firewall fails closed and drops all subsequent traffic going to the
 * firewall. This is the default behavior. CONTINUE - Network Firewall continues to apply rules to
 * the subsequent traffic without context from traffic before the break. This impacts the behavior
 * of rules that depend on this context. For example, if you have a stateful rule to drop http
 * traffic, Network Firewall won't match
 */
export const StreamExceptionPolicy = {
  Drop: "DROP",
  Continue: "CONTINUE",
  Reject: "REJECT",
} as const;
export type StreamExceptionPolicy =
  | (typeof StreamExceptionPolicy)[keyof typeof StreamExceptionPolicy]
  | (string & {});

export const streamExceptionPolicySchema: EnumSchema<StreamExceptionPolicy> =
  s.enumOf<StreamExceptionPolicy>(StreamExceptionPolicy);
