import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplatesTargetAccountConfigurationsRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of an IAM role for the target account. */
  roleArn: string;
  /** The description of the target account. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplatesTargetAccountConfigurationsRequestSchema: Schema<ExperimentTemplatesTargetAccountConfigurationsRequest> =
  s.object<ExperimentTemplatesTargetAccountConfigurationsRequest>(
    {
      clientToken: s.optional(s.string()),
      roleArn: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
