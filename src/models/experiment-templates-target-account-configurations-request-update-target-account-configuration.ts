import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration = {
  /** The Amazon Resource Name (ARN) of an IAM role for the target account. */
  roleArn?: string;
  /** The description of the target account. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfigurationSchema: Schema<ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration> =
  s.object<ExperimentTemplatesTargetAccountConfigurationsRequestUpdateTargetAccountConfiguration>(
    {
      roleArn: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
