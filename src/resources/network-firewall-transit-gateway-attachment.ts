import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApiSchema,
  type XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi,
} from "../models/xamz-target-aws-network-firewall-network-firewall-transit-gateway-attachment-api.js";
import {
  xAmzTargetDeleteNetworkFirewallTransitGatewayAttachmentSchema,
  type XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment,
} from "../models/xamz-target-delete-network-firewall-transit-gateway-attachment.js";
import {
  xAmzTargetRejectNetworkFirewallTransitGatewayAttachmentSchema,
  type XAmzTargetRejectNetworkFirewallTransitGatewayAttachment,
} from "../models/xamz-target-reject-network-firewall-transit-gateway-attachment.js";
import type { Servers } from "../servers.js";

export class NetworkFirewallTransitGatewayAttachment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Network Firewall Transit Gateway Attachment
   *
   * @remarks
   * Accepts a transit gateway attachment request for Network Firewall. When you accept the
   * attachment request, Network Firewall creates the necessary routing components to enable traffic
   * flow between the transit gateway and firewall endpoints. You must accept a transit gateway
   * attachment to complete the creation of a transit gateway-attached firewall, unless auto-accept
   * is enabled on the transit gateway. After acceptance, use DescribeFirewall to verify the
   * firewall status. To reject an attachment instead of accepting it, use
   * RejectNetworkFirewallTransitGatewayAttachment. It can take several minutes for the attachment
   * acceptance to complete and the firewall to become available.
   *
   * @returns Success
   *
   * @throws {@link
   * NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptNetworkFirewallTransitGatewayAttachment(
    request: NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptNetworkFirewallTransitGatewayAttachment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          NetworkFirewallTransitGatewayAttachment.AcceptNetworkFirewallTransitGatewayAttachmentError,
      },
      options,
    );
  }

  /**
   * Delete Network Firewall Transit Gateway Attachment
   *
   * @remarks
   * Deletes a transit gateway attachment from a Network Firewall. Either the firewall owner or the
   * transit gateway owner can delete the attachment. After you delete a transit gateway attachment,
   * traffic will no longer flow through the firewall endpoints. After you initiate the delete
   * operation, use DescribeFirewall to monitor the deletion status.
   *
   * @returns Success
   *
   * @throws {@link
   * NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteNetworkFirewallTransitGatewayAttachment(
    request: NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteNetworkFirewallTransitGatewayAttachment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteNetworkFirewallTransitGatewayAttachmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          NetworkFirewallTransitGatewayAttachment.DeleteNetworkFirewallTransitGatewayAttachmentError,
      },
      options,
    );
  }

  /**
   * Reject Network Firewall Transit Gateway Attachment
   *
   * @remarks
   * Rejects a transit gateway attachment request for Network Firewall. When you reject the
   * attachment request, Network Firewall cancels the creation of routing components between the
   * transit gateway and firewall endpoints. Only the transit gateway owner can reject the
   * attachment. After rejection, no traffic will flow through the firewall endpoints for this
   * attachment. Use DescribeFirewall to monitor the rejection status. To accept the attachment
   * instead of rejecting it, use AcceptNetworkFirewallTransitGatewayAttachment. Once rejected, you
   * cannot reverse this action. To establish connectivity, you must create a new transit
   * gateway-attached firewall.
   *
   * @returns Success
   *
   * @throws {@link
   * NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectNetworkFirewallTransitGatewayAttachment(
    request: NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RejectNetworkFirewallTransitGatewayAttachment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRejectNetworkFirewallTransitGatewayAttachmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          NetworkFirewallTransitGatewayAttachment.RejectNetworkFirewallTransitGatewayAttachmentError,
      },
      options,
    );
  }
}

export namespace NetworkFirewallTransitGatewayAttachment {
  export type AcceptNetworkFirewallTransitGatewayAttachmentRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallNetworkFirewallTransitGatewayAttachmentApi;
  };

  export class AcceptNetworkFirewallTransitGatewayAttachmentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptNetworkFirewallTransitGatewayAttachmentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteNetworkFirewallTransitGatewayAttachmentRequestParams = {
    xAmzTarget: XAmzTargetDeleteNetworkFirewallTransitGatewayAttachment;
  };

  export class DeleteNetworkFirewallTransitGatewayAttachmentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNetworkFirewallTransitGatewayAttachmentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RejectNetworkFirewallTransitGatewayAttachmentRequestParams = {
    xAmzTarget: XAmzTargetRejectNetworkFirewallTransitGatewayAttachment;
  };

  export class RejectNetworkFirewallTransitGatewayAttachmentError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RejectNetworkFirewallTransitGatewayAttachmentError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
