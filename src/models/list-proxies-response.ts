import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proxyMetadataSchema, type ProxyMetadata } from "./proxy-metadata.js";

export type ListProxiesResponse = {
  /**
   * The metadata for the proxies. Depending on your setting for max results and the number of
   * proxies that you have, this might not be the full list.
   */
  proxies?: ProxyMetadata[];
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProxiesResponseSchema: Schema<ListProxiesResponse> = s.object<ListProxiesResponse>(
  {
    proxies: s.optional(s.array(s.lazy(() => proxyMetadataSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      proxies: "Proxies",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
