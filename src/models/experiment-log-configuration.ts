import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentCloudWatchLogsLogConfigurationSchema,
  type ExperimentCloudWatchLogsLogConfiguration,
} from "./experiment-cloud-watch-logs-log-configuration.js";
import {
  experimentS3LogConfigurationSchema,
  type ExperimentS3LogConfiguration,
} from "./experiment-s3-log-configuration.js";

export type ExperimentLogConfiguration = {
  cloudWatchLogsConfiguration?: ExperimentCloudWatchLogsLogConfiguration;
  s3Configuration?: ExperimentS3LogConfiguration;
  /** The schema version. */
  logSchemaVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentLogConfigurationSchema: Schema<ExperimentLogConfiguration> =
  s.object<ExperimentLogConfiguration>(
    {
      cloudWatchLogsConfiguration: s.optional(s.lazy(() => experimentCloudWatchLogsLogConfigurationSchema)),
      s3Configuration: s.optional(s.lazy(() => experimentS3LogConfigurationSchema)),
      logSchemaVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
