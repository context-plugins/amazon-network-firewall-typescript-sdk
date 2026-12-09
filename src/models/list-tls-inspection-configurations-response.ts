import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tlsInspectionConfigurationMetadataSchema,
  type TlsInspectionConfigurationMetadata,
} from "./tls-inspection-configuration-metadata.js";

export type ListTlsInspectionConfigurationsResponse = {
  /**
   * When you request a list of objects with a MaxResults setting, if the number of objects that are
   * still available for retrieval exceeds the maximum you requested, Network Firewall returns a
   * NextToken value in the response. To retrieve the next batch of objects, use the token returned
   * from the prior request in your next request.
   */
  nextToken?: string;
  /**
   * The TLS inspection configuration metadata objects that you've defined. Depending on your
   * setting for max results and the number of TLS inspection configurations, this might not be the
   * full list.
   */
  tlsInspectionConfigurations?: TlsInspectionConfigurationMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTlsInspectionConfigurationsResponseSchema: Schema<ListTlsInspectionConfigurationsResponse> =
  s.object<ListTlsInspectionConfigurationsResponse>(
    {
      nextToken: s.optional(s.string()),
      tlsInspectionConfigurations: s.optional(
        s.array(s.lazy(() => tlsInspectionConfigurationMetadataSchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        tlsInspectionConfigurations: "TLSInspectionConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
