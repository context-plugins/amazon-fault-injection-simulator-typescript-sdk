import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportConfigurationS3OutputInput = {
  /** The name of the S3 bucket where the experiment report will be stored. */
  bucketName?: string;
  /** The prefix of the S3 bucket where the experiment report will be stored. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportConfigurationS3OutputInputSchema: Schema<ReportConfigurationS3OutputInput> =
  s.object<ReportConfigurationS3OutputInput>(
    {
      bucketName: s.optional(s.string()),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
