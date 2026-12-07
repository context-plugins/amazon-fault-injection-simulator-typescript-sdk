import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTargetAccountConfigurationSummary = {
  /** The Amazon Resource Name (ARN) of an IAM role for the target account. */
  roleArn?: string;
  /** The Amazon Web Services account ID of the target account. */
  accountId?: string;
  /** The description of the target account. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTargetAccountConfigurationSummarySchema: Schema<ExperimentTargetAccountConfigurationSummary> =
  s.object<ExperimentTargetAccountConfigurationSummary>(
    {
      roleArn: s.optional(s.string()),
      accountId: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
