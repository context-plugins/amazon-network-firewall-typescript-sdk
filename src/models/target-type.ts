import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetType = {
  TlsSni: "TLS_SNI",
  HttpHost: "HTTP_HOST",
  AwsRoute53ResolvedDomain: "AWS_ROUTE_53_RESOLVED_DOMAIN",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
