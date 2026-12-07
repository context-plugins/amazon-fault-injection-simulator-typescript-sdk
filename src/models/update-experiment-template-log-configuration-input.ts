import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateCloudWatchLogsLogConfigurationInputSchema,
  type ExperimentTemplateCloudWatchLogsLogConfigurationInput,
} from "./experiment-template-cloud-watch-logs-log-configuration-input.js";
import {
  experimentTemplateS3LogConfigurationInputSchema,
  type ExperimentTemplateS3LogConfigurationInput,
} from "./experiment-template-s3-log-configuration-input.js";

export type UpdateExperimentTemplateLogConfigurationInput = {
  cloudWatchLogsConfiguration?: ExperimentTemplateCloudWatchLogsLogConfigurationInput;
  s3Configuration?: ExperimentTemplateS3LogConfigurationInput;
  /** The schema version. */
  logSchemaVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExperimentTemplateLogConfigurationInputSchema: Schema<UpdateExperimentTemplateLogConfigurationInput> =
  s.object<UpdateExperimentTemplateLogConfigurationInput>(
    {
      cloudWatchLogsConfiguration: s.optional(
        s.lazy(() => experimentTemplateCloudWatchLogsLogConfigurationInputSchema),
      ),
      s3Configuration: s.optional(s.lazy(() => experimentTemplateS3LogConfigurationInputSchema)),
      logSchemaVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
