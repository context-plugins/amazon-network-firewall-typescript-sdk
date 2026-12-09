import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeContainerAssociationRequest = {
  /**
   * The descriptive name of the container association. You must specify the ARN or the name, and
   * you can specify both.
   */
  containerAssociationName?: string;
  /**
   * The Amazon Resource Name (ARN) of the container association. You must specify the ARN or the
   * name, and you can specify both.
   */
  containerAssociationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerAssociationRequestSchema: Schema<DescribeContainerAssociationRequest> =
  s.object<DescribeContainerAssociationRequest>(
    {
      containerAssociationName: s.optional(s.string()),
      containerAssociationArn: s.optional(s.string()),
      _keysMap: {
        containerAssociationName: "ContainerAssociationName",
        containerAssociationArn: "ContainerAssociationArn",
      },
    },
    { additionalProperties: s.json() },
  );
