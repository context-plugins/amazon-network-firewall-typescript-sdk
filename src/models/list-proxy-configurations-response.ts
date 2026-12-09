import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  proxyConfigurationMetadataSchema,
  type ProxyConfigurationMetadata,
} from "./proxy-configuration-metadata.js";

export type ListProxyConfigurationsResponse = {
  /**
   * The metadata for the proxy configurations. Depending on your setting for max results and the
   * number of proxy configurations that you have, this might not be the full list.
   */
  proxyConfigurations?: ProxyConfigurationMetadata[];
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

export const listProxyConfigurationsResponseSchema: Schema<ListProxyConfigurationsResponse> =
  s.object<ListProxyConfigurationsResponse>(
    {
      proxyConfigurations: s.optional(s.array(s.lazy(() => proxyConfigurationMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        proxyConfigurations: "ProxyConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
