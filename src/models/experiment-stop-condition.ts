import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentStopCondition = {
  /** The source for the stop condition. */
  source?: string;
  /** The Amazon Resource Name (ARN) of the CloudWatch alarm, if applicable. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentStopConditionSchema: Schema<ExperimentStopCondition> =
  s.object<ExperimentStopCondition>(
    {
      source: s.optional(s.string()),
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
