import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExperimentTemplateStopConditionInput = {
  /**
   * The source for the stop condition. Specify aws:cloudwatch:alarm if the stop condition is
   * defined by a CloudWatch alarm. Specify none if there is no stop condition.
   */
  source: string;
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch alarm. This is required if the source is a
   * CloudWatch alarm.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperimentTemplateStopConditionInputSchema: Schema<CreateExperimentTemplateStopConditionInput> =
  s.object<CreateExperimentTemplateStopConditionInput>(
    {
      source: s.string(),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
