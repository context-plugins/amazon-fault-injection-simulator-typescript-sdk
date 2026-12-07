import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTargetSchema, type ActionTarget } from "./action-target.js";

export type ActionSummary = {
  /** The ID of the action. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the action. */
  arn?: string;
  /** The description for the action. */
  description?: string;
  /** The targets for the action. */
  targets?: Record<string, ActionTarget>;
  /** The tags for the action. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSummarySchema: Schema<ActionSummary> = s.object<ActionSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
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
