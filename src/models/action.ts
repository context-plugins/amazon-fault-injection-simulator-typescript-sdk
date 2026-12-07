import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionParameterSchema, type ActionParameter } from "./action-parameter.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type Action = {
  /** The ID of the action. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the action. */
  arn?: string;
  /** The description for the action. */
  description?: string;
  /** The action parameters, if applicable. */
  parameters?: Record<string, ActionParameter>;
  /** The supported targets for the action. */
  targets?: Record<string, ActionTarget>;
  /** The tags for the action. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    parameters: s.optional(
      s.record(
        s.string(),
        s.lazy(() => actionParameterSchema),
      ),
    ),
    targets: s.optional(
      s.record(
        s.string(),
        s.lazy(() => actionTargetSchema),
      ),
    ),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
