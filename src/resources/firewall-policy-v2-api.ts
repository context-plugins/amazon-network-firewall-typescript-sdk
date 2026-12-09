import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsNetworkFirewallFirewallPolicyV2ApiSchema,
  type XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api,
} from "../models/xamz-target-aws-network-firewall-firewall-policy-v2-api.js";
import {
  xAmzTargetDeleteFirewallPolicyV2Schema,
  type XAmzTargetDeleteFirewallPolicyV2,
} from "../models/xamz-target-delete-firewall-policy-v2.js";
import {
  xAmzTargetDescribeFirewallPolicyV2Schema,
  type XAmzTargetDescribeFirewallPolicyV2,
} from "../models/xamz-target-describe-firewall-policy-v2.js";
import {
  xAmzTargetUpdateFirewallPolicyV2Schema,
  type XAmzTargetUpdateFirewallPolicyV2,
} from "../models/xamz-target-update-firewall-policy-v2.js";
import type { Servers } from "../servers.js";

export class FirewallPolicyV2Api {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Firewall Policy V2
   *
   * @remarks
   * Creates a Next Generation policy according to the specifications. A Next Generation policy
   * defines the behavior of a firewall in a collection of firewall engine and IPS engine rule
   * groups and other settings. You can use one firewall policy for multiple firewalls. For more
   * information, see Next Generation policies in the Network Firewall Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link FirewallPolicyV2Api.CreateFirewallPolicyV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFirewallPolicyV2(
    request: FirewallPolicyV2Api.CreateFirewallPolicyV2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FirewallPolicyV2Api.CreateFirewallPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFirewallPolicyV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallFirewallPolicyV2ApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FirewallPolicyV2Api.CreateFirewallPolicyV2Error,
      },
      options,
    );
  }

  /**
   * Delete Firewall Policy V2
   *
   * @remarks
   * Deletes the specified FirewallPolicyV2.
   *
   * @returns Success
   *
   * @throws {@link FirewallPolicyV2Api.DeleteFirewallPolicyV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFirewallPolicyV2(
    request: FirewallPolicyV2Api.DeleteFirewallPolicyV2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FirewallPolicyV2Api.DeleteFirewallPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFirewallPolicyV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFirewallPolicyV2Schema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FirewallPolicyV2Api.DeleteFirewallPolicyV2Error,
      },
      options,
    );
  }

  /**
   * Describe Firewall Policy V2
   *
   * @remarks
   * Returns the data objects for the specified Next Generation policy.
   *
   * @returns Success
   *
   * @throws {@link FirewallPolicyV2Api.DescribeFirewallPolicyV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFirewallPolicyV2(
    request: FirewallPolicyV2Api.DescribeFirewallPolicyV2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FirewallPolicyV2Api.DescribeFirewallPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFirewallPolicyV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFirewallPolicyV2Schema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FirewallPolicyV2Api.DescribeFirewallPolicyV2Error,
      },
      options,
    );
  }

  /**
   * Update Firewall Policy V2
   *
   * @remarks
   * Updates the properties of the specified Next Generation policy.
   *
   * @returns Success
   *
   * @throws {@link FirewallPolicyV2Api.UpdateFirewallPolicyV2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallPolicyV2(
    request: FirewallPolicyV2Api.UpdateFirewallPolicyV2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FirewallPolicyV2Api.UpdateFirewallPolicyV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallPolicyV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateFirewallPolicyV2Schema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FirewallPolicyV2Api.UpdateFirewallPolicyV2Error,
      },
      options,
    );
  }
}

export namespace FirewallPolicyV2Api {
  export type CreateFirewallPolicyV2RequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallFirewallPolicyV2Api;
  };

  export class CreateFirewallPolicyV2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFirewallPolicyV2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFirewallPolicyV2RequestParams = {
    xAmzTarget: XAmzTargetDeleteFirewallPolicyV2;
  };

  export class DeleteFirewallPolicyV2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFirewallPolicyV2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFirewallPolicyV2RequestParams = {
    xAmzTarget: XAmzTargetDescribeFirewallPolicyV2;
  };

  export class DescribeFirewallPolicyV2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFirewallPolicyV2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallPolicyV2RequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallPolicyV2;
  };

  export class UpdateFirewallPolicyV2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallPolicyV2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
