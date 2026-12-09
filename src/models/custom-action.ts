import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionDefinitionSchema, type ActionDefinition } from "./action-definition.js";

export type CustomAction = {
  /**
   * The descriptive name of the custom action. You can't change the name of a custom action after
   * you create it.
   */
  actionName: string;
  actionDefinition: ActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customActionSchema: Schema<CustomAction> = s.object<CustomAction>(
  {
    actionName: s.string(),
    actionDefinition: actionDefinitionSchema,
    _keysMap: {
      actionName: "ActionName",
      actionDefinition: "ActionDefinition",
    },
  },
  { additionalProperties: s.json() },
);
