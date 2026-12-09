import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type Attachment = {
  /**
   * The unique identifier of the subnet that you've specified to be used for a firewall endpoint.
   */
  subnetId?: string;
  /**
   * The identifier of the firewall endpoint that Network Firewall has instantiated in the subnet.
   * You use this to identify the firewall endpoint in the VPC route tables, when you redirect the
   * VPC traffic through the endpoint.
   */
  endpointId?: string;
  /**
   * The current status of the firewall endpoint instantiation in the subnet. When this value is
   * READY, the endpoint is available to handle network traffic. Otherwise, this value reflects its
   * state, for example CREATING or DELETING.
   */
  status?: Status;
  /**
   * If Network Firewall fails to create or delete the firewall endpoint in the subnet, it populates
   * this with the reason for the error or failure and how to resolve it. A FAILED status indicates
   * a non-recoverable state, and a ERROR status indicates an issue that you can fix. Depending on
   * the error, it can take as many as 15 minutes to populate this field. For more information about
   * the causes for failiure or errors and solutions available for this field, see Troubleshooting
   * firewall endpoint failures in the Network Firewall Developer Guide.
   */
  statusMessage?: string;
  /**
   * The DNS name that resolves to the firewall endpoint in the subnet. This is populated for proxy
   * mode firewalls, where clients direct traffic to the firewall's proxy using this name.
   */
  dnsName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentSchema: Schema<Attachment> = s.object<Attachment>(
  {
    subnetId: s.optional(s.string()),
    endpointId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    statusMessage: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    _keysMap: {
      subnetId: "SubnetId",
      endpointId: "EndpointId",
      status: "Status",
      statusMessage: "StatusMessage",
      dnsName: "DnsName",
    },
  },
  { additionalProperties: s.json() },
);
