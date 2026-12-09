import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAttachRuleGroupsToProxyConfigurationSchema,
  type XAmzTargetAttachRuleGroupsToProxyConfiguration,
} from "../models/xamz-target-attach-rule-groups-to-proxy-configuration.js";
import {
  xAmzTargetAwsNetworkFirewallOperationsApiSchema,
  type XAmzTargetAwsNetworkFirewallOperationsApi,
} from "../models/xamz-target-aws-network-firewall-operations-api.js";
import {
  xAmzTargetDescribeFirewallMetadataSchema,
  type XAmzTargetDescribeFirewallMetadata,
} from "../models/xamz-target-describe-firewall-metadata.js";
import {
  xAmzTargetDescribeFlowOperationSchema,
  type XAmzTargetDescribeFlowOperation,
} from "../models/xamz-target-describe-flow-operation.js";
import {
  xAmzTargetDescribeRuleGroupSummarySchema,
  type XAmzTargetDescribeRuleGroupSummary,
} from "../models/xamz-target-describe-rule-group-summary.js";
import {
  xAmzTargetDetachRuleGroupsFromProxyConfigurationSchema,
  type XAmzTargetDetachRuleGroupsFromProxyConfiguration,
} from "../models/xamz-target-detach-rule-groups-from-proxy-configuration.js";
import {
  xAmzTargetDisassociateAvailabilityZonesSchema,
  type XAmzTargetDisassociateAvailabilityZones,
} from "../models/xamz-target-disassociate-availability-zones.js";
import {
  xAmzTargetGetAnalysisReportResultsSchema,
  type XAmzTargetGetAnalysisReportResults,
} from "../models/xamz-target-get-analysis-report-results.js";
import {
  xAmzTargetListAnalysisReportsSchema,
  type XAmzTargetListAnalysisReports,
} from "../models/xamz-target-list-analysis-reports.js";
import {
  xAmzTargetListFirewallPoliciesV2Schema,
  type XAmzTargetListFirewallPoliciesV2,
} from "../models/xamz-target-list-firewall-policies-v2.js";
import {
  xAmzTargetListFlowOperationResultsSchema,
  type XAmzTargetListFlowOperationResults,
} from "../models/xamz-target-list-flow-operation-results.js";
import {
  xAmzTargetListFlowOperationsSchema,
  type XAmzTargetListFlowOperations,
} from "../models/xamz-target-list-flow-operations.js";
import {
  xAmzTargetStartAnalysisReportSchema,
  type XAmzTargetStartAnalysisReport,
} from "../models/xamz-target-start-analysis-report.js";
import {
  xAmzTargetStartFlowCaptureSchema,
  type XAmzTargetStartFlowCapture,
} from "../models/xamz-target-start-flow-capture.js";
import {
  xAmzTargetStartFlowFlushSchema,
  type XAmzTargetStartFlowFlush,
} from "../models/xamz-target-start-flow-flush.js";
import {
  xAmzTargetUpdateAvailabilityZoneChangeProtectionSchema,
  type XAmzTargetUpdateAvailabilityZoneChangeProtection,
} from "../models/xamz-target-update-availability-zone-change-protection.js";
import {
  xAmzTargetUpdateFirewallAnalysisSettingsSchema,
  type XAmzTargetUpdateFirewallAnalysisSettings,
} from "../models/xamz-target-update-firewall-analysis-settings.js";
import {
  xAmzTargetUpdateProxyRuleGroupPrioritiesSchema,
  type XAmzTargetUpdateProxyRuleGroupPriorities,
} from "../models/xamz-target-update-proxy-rule-group-priorities.js";
import {
  xAmzTargetUpdateProxyRulePrioritiesSchema,
  type XAmzTargetUpdateProxyRulePriorities,
} from "../models/xamz-target-update-proxy-rule-priorities.js";
import {
  xAmzTargetUpdateProxySettingsSchema,
  type XAmzTargetUpdateProxySettings,
} from "../models/xamz-target-update-proxy-settings.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Availability Zones
   *
   * @remarks
   * Associates the specified Availability Zones with a transit gateway-attached firewall. For each
   * Availability Zone, Network Firewall creates a firewall endpoint to process traffic. You can
   * specify one or more Availability Zones where you want to deploy the firewall. After adding
   * Availability Zones, you must update your transit gateway route tables to direct traffic through
   * the new firewall endpoints. Use DescribeFirewall to monitor the status of the new endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateAvailabilityZonesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateAvailabilityZones(
    request: Operations.AssociateAvailabilityZonesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AssociateAvailabilityZonesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateAvailabilityZones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsNetworkFirewallOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AssociateAvailabilityZonesError,
      },
      options,
    );
  }

  /**
   * Attach Rule Groups To Proxy Configuration
   *
   * @remarks
   * Attaches ProxyRuleGroup resources to a ProxyConfiguration A Proxy Configuration defines the
   * monitoring and protection behavior for a Proxy. The details of the behavior are defined in the
   * rule groups that you add to your configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.AttachRuleGroupsToProxyConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  attachRuleGroupsToProxyConfiguration(
    request: Operations.AttachRuleGroupsToProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AttachRuleGroupsToProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AttachRuleGroupsToProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAttachRuleGroupsToProxyConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AttachRuleGroupsToProxyConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Firewall Metadata
   *
   * @remarks
   * Returns the high-level information about a firewall, including the Availability Zones where the
   * Firewall is currently in use.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFirewallMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFirewallMetadata(
    request: Operations.DescribeFirewallMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeFirewallMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFirewallMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFirewallMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeFirewallMetadataError,
      },
      options,
    );
  }

  /**
   * Describe Flow Operation
   *
   * @remarks
   * Returns key information about a specific flow operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeFlowOperationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFlowOperation(
    request: Operations.DescribeFlowOperationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeFlowOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFlowOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFlowOperationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeFlowOperationError,
      },
      options,
    );
  }

  /**
   * Describe Rule Group Summary
   *
   * @remarks
   * Returns detailed information for a stateful rule group. For active threat defense Amazon Web
   * Services managed rule groups, this operation provides insight into the protections enabled by
   * the rule group, based on Suricata rule metadata fields. Summaries are available for rule groups
   * you manage and for active threat defense Amazon Web Services managed rule groups. To modify how
   * threat information appears in summaries, use the SummaryConfiguration parameter in
   * UpdateRuleGroup.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeRuleGroupSummaryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRuleGroupSummary(
    request: Operations.DescribeRuleGroupSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeRuleGroupSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRuleGroupSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRuleGroupSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeRuleGroupSummaryError,
      },
      options,
    );
  }

  /**
   * Detach Rule Groups From Proxy Configuration
   *
   * @remarks
   * Detaches ProxyRuleGroup resources from a ProxyConfiguration A Proxy Configuration defines the
   * monitoring and protection behavior for a Proxy. The details of the behavior are defined in the
   * rule groups that you add to your configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DetachRuleGroupsFromProxyConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detachRuleGroupsFromProxyConfiguration(
    request: Operations.DetachRuleGroupsFromProxyConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DetachRuleGroupsFromProxyConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DetachRuleGroupsFromProxyConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDetachRuleGroupsFromProxyConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DetachRuleGroupsFromProxyConfigurationError,
      },
      options,
    );
  }

  /**
   * Disassociate Availability Zones
   *
   * @remarks
   * Removes the specified Availability Zone associations from a transit gateway-attached firewall.
   * This removes the firewall endpoints from these Availability Zones and stops traffic filtering
   * in those zones. Before removing an Availability Zone, ensure you've updated your transit
   * gateway route tables to redirect traffic appropriately. If AvailabilityZoneChangeProtection is
   * enabled, you must first disable it using UpdateAvailabilityZoneChangeProtection. To verify the
   * status of your Availability Zone changes, use DescribeFirewall.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateAvailabilityZonesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateAvailabilityZones(
    request: Operations.DisassociateAvailabilityZonesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisassociateAvailabilityZonesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateAvailabilityZones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateAvailabilityZonesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisassociateAvailabilityZonesError,
      },
      options,
    );
  }

  /**
   * Get Analysis Report Results
   *
   * @remarks
   * The results of a COMPLETED analysis report generated with StartAnalysisReport. For more
   * information, see AnalysisTypeReportResult.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAnalysisReportResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnalysisReportResults(
    request: Operations.GetAnalysisReportResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAnalysisReportResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAnalysisReportResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAnalysisReportResultsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAnalysisReportResultsError,
      },
      options,
    );
  }

  /**
   * List Analysis Reports
   *
   * @remarks
   * Returns a list of all traffic analysis reports generated within the last 30 days.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAnalysisReportsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnalysisReports(
    request: Operations.ListAnalysisReportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAnalysisReportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListAnalysisReports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAnalysisReportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAnalysisReportsError,
      },
      options,
    );
  }

  /**
   * List Firewall Policies V2
   *
   * @remarks
   * Retrieves the metadata for the Next Generation policies that you have defined. Depending on
   * your setting for max results and the number of firewall policies, a single call might not
   * return the full list.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFirewallPoliciesV2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFirewallPoliciesV2(
    request: Operations.ListFirewallPoliciesV2RequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFirewallPoliciesV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFirewallPoliciesV2"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFirewallPoliciesV2Schema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFirewallPoliciesV2Error,
      },
      options,
    );
  }

  /**
   * List Flow Operation Results
   *
   * @remarks
   * Returns the results of a specific flow operation. Flow operations let you manage the flows
   * tracked in the flow table, also known as the firewall table. A flow is network traffic that is
   * monitored by a firewall, either by stateful or stateless rules. For traffic to be considered
   * part of a flow, it must share Destination, DestinationPort, Direction, Protocol, Source, and
   * SourcePort.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFlowOperationResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFlowOperationResults(
    request: Operations.ListFlowOperationResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFlowOperationResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFlowOperationResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListFlowOperationResultsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFlowOperationResultsError,
      },
      options,
    );
  }

  /**
   * List Flow Operations
   *
   * @remarks
   * Returns a list of all flow operations ran in a specific firewall. You can optionally narrow the
   * request scope by specifying the operation type or Availability Zone associated with a
   * firewall's flow operations. Flow operations let you manage the flows tracked in the flow table,
   * also known as the firewall table. A flow is network traffic that is monitored by a firewall,
   * either by stateful or stateless rules. For traffic to be considered part of a flow, it must
   * share Destination, DestinationPort, Direction, Protocol, Source, and SourcePort.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListFlowOperationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFlowOperations(
    request: Operations.ListFlowOperationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListFlowOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListFlowOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFlowOperationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListFlowOperationsError,
      },
      options,
    );
  }

  /**
   * Start Analysis Report
   *
   * @remarks
   * Generates a traffic analysis report for the timeframe and traffic type you specify. For
   * information on the contents of a traffic analysis report, see AnalysisReport.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartAnalysisReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAnalysisReport(
    request: Operations.StartAnalysisReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartAnalysisReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartAnalysisReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartAnalysisReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartAnalysisReportError,
      },
      options,
    );
  }

  /**
   * Start Flow Capture
   *
   * @remarks
   * Begins capturing the flows in a firewall, according to the filters you define. Captures are
   * similar, but not identical to snapshots. Capture operations provide visibility into flows that
   * are not closed and are tracked by a firewall's flow table. Unlike snapshots, captures are a
   * time-boxed view. A flow is network traffic that is monitored by a firewall, either by stateful
   * or stateless rules. For traffic to be considered part of a flow, it must share Destination,
   * DestinationPort, Direction, Protocol, Source, and SourcePort. To avoid encountering operation
   * limits, you should avoid starting captures with broad filters, like wide IP ranges. Instead, we
   * recommend you define more specific criteria with FlowFilters, like narrow IP ranges, ports, or
   * protocols.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartFlowCaptureError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startFlowCapture(
    request: Operations.StartFlowCaptureRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartFlowCaptureError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartFlowCapture"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartFlowCaptureSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartFlowCaptureError,
      },
      options,
    );
  }

  /**
   * Start Flow Flush
   *
   * @remarks
   * Begins the flushing of traffic from the firewall, according to the filters you define. When the
   * operation starts, impacted flows are temporarily marked as timed out before the Suricata engine
   * prunes, or flushes, the flows from the firewall table. While the flush completes, impacted
   * flows are processed as midstream traffic. This may result in a temporary increase in midstream
   * traffic metrics. We recommend that you double check your stream exception policy before you
   * perform a flush operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartFlowFlushError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startFlowFlush(
    request: Operations.StartFlowFlushRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartFlowFlushError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartFlowFlush"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartFlowFlushSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartFlowFlushError,
      },
      options,
    );
  }

  /**
   * Update Availability Zone Change Protection
   *
   * @remarks
   * Modifies the AvailabilityZoneChangeProtection setting for a transit gateway-attached firewall.
   * When enabled, this setting prevents accidental changes to the firewall's Availability Zone
   * configuration. This helps protect against disrupting traffic flow in production environments.
   * When enabled, you must disable this protection before using AssociateAvailabilityZones or
   * DisassociateAvailabilityZones to modify the firewall's Availability Zone configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateAvailabilityZoneChangeProtectionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAvailabilityZoneChangeProtection(
    request: Operations.UpdateAvailabilityZoneChangeProtectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateAvailabilityZoneChangeProtectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAvailabilityZoneChangeProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateAvailabilityZoneChangeProtectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateAvailabilityZoneChangeProtectionError,
      },
      options,
    );
  }

  /**
   * Update Firewall Analysis Settings
   *
   * @remarks
   * Enables specific types of firewall analysis on a specific firewall you define.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateFirewallAnalysisSettingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFirewallAnalysisSettings(
    request: Operations.UpdateFirewallAnalysisSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateFirewallAnalysisSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateFirewallAnalysisSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateFirewallAnalysisSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateFirewallAnalysisSettingsError,
      },
      options,
    );
  }

  /**
   * Update Proxy Rule Group Priorities
   *
   * @remarks
   * Updates proxy rule group priorities within a proxy configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateProxyRuleGroupPrioritiesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxyRuleGroupPriorities(
    request: Operations.UpdateProxyRuleGroupPrioritiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateProxyRuleGroupPrioritiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxyRuleGroupPriorities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateProxyRuleGroupPrioritiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateProxyRuleGroupPrioritiesError,
      },
      options,
    );
  }

  /**
   * Update Proxy Rule Priorities
   *
   * @remarks
   * Updates proxy rule priorities within a proxy rule group.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateProxyRulePrioritiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxyRulePriorities(
    request: Operations.UpdateProxyRulePrioritiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateProxyRulePrioritiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxyRulePriorities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateProxyRulePrioritiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateProxyRulePrioritiesError,
      },
      options,
    );
  }

  /**
   * Update Proxy Settings
   *
   * @remarks
   * Modifies the proxy listener configuration of a proxy mode firewall. Proxy mode firewalls are
   * created with NoSourcePreservation set to TRUE. Use this operation to change the ports and
   * protocols on which the firewall's proxy listens for traffic.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateProxySettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonNetworkFirewallError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProxySettings(
    request: Operations.UpdateProxySettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateProxySettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateProxySettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProxySettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateProxySettingsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateAvailabilityZonesRequestParams = {
    xAmzTarget: XAmzTargetAwsNetworkFirewallOperationsApi;
  };

  export class AssociateAvailabilityZonesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAvailabilityZonesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type AttachRuleGroupsToProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetAttachRuleGroupsToProxyConfiguration;
  };

  export class AttachRuleGroupsToProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachRuleGroupsToProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFirewallMetadataRequestParams = {
    xAmzTarget: XAmzTargetDescribeFirewallMetadata;
  };

  export class DescribeFirewallMetadataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFirewallMetadataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFlowOperationRequestParams = {
    xAmzTarget: XAmzTargetDescribeFlowOperation;
  };

  export class DescribeFlowOperationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFlowOperationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRuleGroupSummaryRequestParams = {
    xAmzTarget: XAmzTargetDescribeRuleGroupSummary;
  };

  export class DescribeRuleGroupSummaryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRuleGroupSummaryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetachRuleGroupsFromProxyConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDetachRuleGroupsFromProxyConfiguration;
  };

  export class DetachRuleGroupsFromProxyConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachRuleGroupsFromProxyConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateAvailabilityZonesRequestParams = {
    xAmzTarget: XAmzTargetDisassociateAvailabilityZones;
  };

  export class DisassociateAvailabilityZonesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAvailabilityZonesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAnalysisReportResultsRequestParams = {
    xAmzTarget: XAmzTargetGetAnalysisReportResults;
  };

  export class GetAnalysisReportResultsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalysisReportResultsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAnalysisReportsRequestParams = {
    xAmzTarget: XAmzTargetListAnalysisReports;
  };

  export class ListAnalysisReportsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalysisReportsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFirewallPoliciesV2RequestParams = {
    xAmzTarget: XAmzTargetListFirewallPoliciesV2;
  };

  export class ListFirewallPoliciesV2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFirewallPoliciesV2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFlowOperationResultsRequestParams = {
    xAmzTarget: XAmzTargetListFlowOperationResults;
  };

  export class ListFlowOperationResultsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowOperationResultsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFlowOperationsRequestParams = {
    xAmzTarget: XAmzTargetListFlowOperations;
  };

  export class ListFlowOperationsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListFlowOperationsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartAnalysisReportRequestParams = {
    xAmzTarget: XAmzTargetStartAnalysisReport;
  };

  export class StartAnalysisReportError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartAnalysisReportError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartFlowCaptureRequestParams = {
    xAmzTarget: XAmzTargetStartFlowCapture;
  };

  export class StartFlowCaptureError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartFlowCaptureError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartFlowFlushRequestParams = {
    xAmzTarget: XAmzTargetStartFlowFlush;
  };

  export class StartFlowFlushError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartFlowFlushError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAvailabilityZoneChangeProtectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateAvailabilityZoneChangeProtection;
  };

  export class UpdateAvailabilityZoneChangeProtectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAvailabilityZoneChangeProtectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateFirewallAnalysisSettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateFirewallAnalysisSettings;
  };

  export class UpdateFirewallAnalysisSettingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFirewallAnalysisSettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxyRuleGroupPrioritiesRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxyRuleGroupPriorities;
  };

  export class UpdateProxyRuleGroupPrioritiesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxyRuleGroupPrioritiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxyRulePrioritiesRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxyRulePriorities;
  };

  export class UpdateProxyRulePrioritiesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxyRulePrioritiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateProxySettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateProxySettings;
  };

  export class UpdateProxySettingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProxySettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
