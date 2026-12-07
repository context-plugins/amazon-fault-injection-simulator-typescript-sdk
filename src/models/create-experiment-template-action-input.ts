import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExperimentTemplateActionInput = {
  /** The ID of the action. The format of the action ID is: aws:service-name:action-type. */
  actionId: string;
  /** A description for the action. */
  description?: string;
  /** The parameters for the action, if applicable. */
  parameters?: Record<string, string>;
  /** The targets for the action. */
  targets?: Record<string, string>;
  /**
   * The name of the action that must be completed before the current action starts. Omit this
   * parameter to run the action at the start of the experiment.
   */
  startAfter?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperimentTemplateActionInputSchema: Schema<CreateExperimentTemplateActionInput> =
  s.object<CreateExperimentTemplateActionInput>(
    {
      actionId: s.string(),
      description: s.optional(s.string()),
      parameters: s.optional(s.record(s.string(), s.string())),
      targets: s.optional(s.record(s.string(), s.string())),
      startAfter: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
