import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceMetadata = {
  /** The Amazon Resource Name (ARN) of the rule group that your own rule group is copied from. */
  sourceArn?: string;
  /**
   * The update token of the Amazon Web Services managed rule group that your own rule group is
   * copied from. To determine the update token for the managed rule group, call DescribeRuleGroup.
   */
  sourceUpdateToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceMetadataSchema: Schema<SourceMetadata> = s.object<SourceMetadata>(
  {
    sourceArn: s.optional(s.string()),
    sourceUpdateToken: s.optional(s.string()),
    _keysMap: {
      sourceArn: "SourceArn",
      sourceUpdateToken: "SourceUpdateToken",
    },
  },
  { additionalProperties: s.json() },
);
