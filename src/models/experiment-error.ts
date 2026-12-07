import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentError = {
  /** The Amazon Web Services Account ID where the experiment failure occurred. */
  accountId?: string;
  /** The error code for the failed experiment. */
  code?: string;
  /** Context for the section of the experiment template that failed. */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentErrorSchema: Schema<ExperimentError> = s.object<ExperimentError>(
  {
    accountId: s.optional(s.string()),
    code: s.optional(s.string()),
    location: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
