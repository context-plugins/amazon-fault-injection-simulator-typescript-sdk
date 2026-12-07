import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createExperimentTemplateActionInputSchema,
  type CreateExperimentTemplateActionInput,
} from "./create-experiment-template-action-input.js";
import {
  createExperimentTemplateExperimentOptionsInputSchema,
  type CreateExperimentTemplateExperimentOptionsInput,
} from "./create-experiment-template-experiment-options-input.js";
import {
  createExperimentTemplateLogConfigurationInputSchema,
  type CreateExperimentTemplateLogConfigurationInput,
} from "./create-experiment-template-log-configuration-input.js";
import {
  createExperimentTemplateReportConfigurationInputSchema,
  type CreateExperimentTemplateReportConfigurationInput,
} from "./create-experiment-template-report-configuration-input.js";
import {
  createExperimentTemplateStopConditionInputSchema,
  type CreateExperimentTemplateStopConditionInput,
} from "./create-experiment-template-stop-condition-input.js";
import {
  createExperimentTemplateTargetInputSchema,
  type CreateExperimentTemplateTargetInput,
} from "./create-experiment-template-target-input.js";

export type ExperimentTemplatesRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** A description for the experiment template. */
  description: string;
  /** The stop conditions. */
  stopConditions: CreateExperimentTemplateStopConditionInput[];
  /** The targets for the experiment. */
  targets?: Record<string, CreateExperimentTemplateTargetInput>;
  /** The actions for the experiment. */
  actions: Record<string, CreateExperimentTemplateActionInput>;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform
   * service actions on your behalf.
   */
  roleArn: string;
  /** The tags to apply to the experiment template. */
  tags?: Record<string, string>;
  logConfiguration?: CreateExperimentTemplateLogConfigurationInput;
  experimentOptions?: CreateExperimentTemplateExperimentOptionsInput;
  experimentReportConfiguration?: CreateExperimentTemplateReportConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplatesRequestSchema: Schema<ExperimentTemplatesRequest> =
  s.object<ExperimentTemplatesRequest>(
    {
      clientToken: s.string(),
      description: s.string(),
      stopConditions: s.array(s.lazy(() => createExperimentTemplateStopConditionInputSchema)),
      targets: s.optional(
        s.record(
          s.string(),
          s.lazy(() => createExperimentTemplateTargetInputSchema),
        ),
      ),
      actions: s.record(
        s.string(),
        s.lazy(() => createExperimentTemplateActionInputSchema),
      ),
      roleArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      logConfiguration: s.optional(s.lazy(() => createExperimentTemplateLogConfigurationInputSchema)),
      experimentOptions: s.optional(s.lazy(() => createExperimentTemplateExperimentOptionsInputSchema)),
      experimentReportConfiguration: s.optional(
        s.lazy(() => createExperimentTemplateReportConfigurationInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
