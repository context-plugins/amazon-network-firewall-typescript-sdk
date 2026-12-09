import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of storage destination to send these logs to. You can send logs to an Amazon S3 bucket,
 * a CloudWatch log group, or a Firehose delivery stream.
 */
export const LogDestinationType = {
  S3: "S3",
  CloudWatchLogs: "CloudWatchLogs",
  KinesisDataFirehose: "KinesisDataFirehose",
} as const;
export type LogDestinationType = (typeof LogDestinationType)[keyof typeof LogDestinationType] | (string & {});

export const logDestinationTypeSchema: EnumSchema<LogDestinationType> =
  s.enumOf<LogDestinationType>(LogDestinationType);
