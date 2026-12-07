import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateCloudWatchLogsLogConfigurationSchema,
  type ExperimentTemplateCloudWatchLogsLogConfiguration,
} from "./experiment-template-cloud-watch-logs-log-configuration.js";
import {
  experimentTemplateS3LogConfigurationSchema,
  type ExperimentTemplateS3LogConfiguration,
} from "./experiment-template-s3-log-configuration.js";

export type ExperimentTemplateLogConfiguration = {
  cloudWatchLogsConfiguration?: ExperimentTemplateCloudWatchLogsLogConfiguration;
  s3Configuration?: ExperimentTemplateS3LogConfiguration;
  /** The schema version. */
  logSchemaVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateLogConfigurationSchema: Schema<ExperimentTemplateLogConfiguration> =
  s.object<ExperimentTemplateLogConfiguration>(
    {
      cloudWatchLogsConfiguration: s.optional(
        s.lazy(() => experimentTemplateCloudWatchLogsLogConfigurationSchema),
      ),
      s3Configuration: s.optional(s.lazy(() => experimentTemplateS3LogConfigurationSchema)),
      logSchemaVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
