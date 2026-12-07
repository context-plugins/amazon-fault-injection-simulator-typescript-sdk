import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateS3LogConfigurationInput = {
  /** The name of the destination bucket. */
  bucketName: string;
  /** The bucket prefix. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateS3LogConfigurationInputSchema: Schema<ExperimentTemplateS3LogConfigurationInput> =
  s.object<ExperimentTemplateS3LogConfigurationInput>(
    {
      bucketName: s.string(),
      prefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
