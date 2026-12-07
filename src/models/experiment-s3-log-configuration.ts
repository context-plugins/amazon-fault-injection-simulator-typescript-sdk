import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentS3LogConfiguration = {
  /** The name of the destination bucket. */
  bucketName?: string;
  /** The bucket prefix. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentS3LogConfigurationSchema: Schema<ExperimentS3LogConfiguration> =
  s.object<ExperimentS3LogConfiguration>(
    {
      bucketName: s.optional(s.string()),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
