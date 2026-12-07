import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput = {
  /** The Amazon Resource Name (ARN) of the destination Amazon CloudWatch Logs log group. */
  logGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateCloudWatchLogsLogConfigurationInputSchema: Schema<ExperimentTemplateCloudWatchLogsLogConfigurationInput> =
  s.object<ExperimentTemplateCloudWatchLogsLogConfigurationInput>(
    {
      logGroupArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
