import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateAction = {
  /** The ID of the action. */
  actionId?: string;
  /** A description for the action. */
  description?: string;
  /** The parameters for the action. */
  parameters?: Record<string, string>;
  /** The targets for the action. */
  targets?: Record<string, string>;
  /** The name of the action that must be completed before the current action starts. */
  startAfter?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateActionSchema: Schema<ExperimentTemplateAction> =
  s.object<ExperimentTemplateAction>(
    {
      actionId: s.optional(s.string()),
      description: s.optional(s.string()),
      parameters: s.optional(s.record(s.string(), s.string())),
      targets: s.optional(s.record(s.string(), s.string())),
      startAfter: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
