import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportConfigurationS3Output = {
  /** The name of the S3 bucket where the experiment report will be stored. */
  bucketName?: string;
  /** The prefix of the S3 bucket where the experiment report will be stored. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportConfigurationS3OutputSchema: Schema<ReportConfigurationS3Output> =
  s.object<ReportConfigurationS3Output>(
    {
      bucketName: s.optional(s.string()),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
