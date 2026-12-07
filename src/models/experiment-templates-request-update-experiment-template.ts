import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateExperimentTemplateActionInputItemSchema,
  type UpdateExperimentTemplateActionInputItem,
} from "./update-experiment-template-action-input-item.js";
import {
  updateExperimentTemplateExperimentOptionsInputSchema,
  type UpdateExperimentTemplateExperimentOptionsInput,
} from "./update-experiment-template-experiment-options-input.js";
import {
  updateExperimentTemplateLogConfigurationInputSchema,
  type UpdateExperimentTemplateLogConfigurationInput,
} from "./update-experiment-template-log-configuration-input.js";
import {
  updateExperimentTemplateReportConfigurationInputSchema,
  type UpdateExperimentTemplateReportConfigurationInput,
} from "./update-experiment-template-report-configuration-input.js";
import {
  updateExperimentTemplateStopConditionInputSchema,
  type UpdateExperimentTemplateStopConditionInput,
} from "./update-experiment-template-stop-condition-input.js";
import {
  updateExperimentTemplateTargetInputSchema,
  type UpdateExperimentTemplateTargetInput,
} from "./update-experiment-template-target-input.js";

export type ExperimentTemplatesRequestUpdateExperimentTemplate = {
  /** A description for the template. */
  description?: string;
  /** The stop conditions for the experiment. */
  stopConditions?: UpdateExperimentTemplateStopConditionInput[];
  /** The targets for the experiment. */
  targets?: Record<string, UpdateExperimentTemplateTargetInput>;
  /** The actions for the experiment. */
  actions?: Record<string, UpdateExperimentTemplateActionInputItem>;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform
   * service actions on your behalf.
   */
  roleArn?: string;
  logConfiguration?: UpdateExperimentTemplateLogConfigurationInput;
  experimentOptions?: UpdateExperimentTemplateExperimentOptionsInput;
  experimentReportConfiguration?: UpdateExperimentTemplateReportConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplatesRequestUpdateExperimentTemplateSchema: Schema<ExperimentTemplatesRequestUpdateExperimentTemplate> =
  s.object<ExperimentTemplatesRequestUpdateExperimentTemplate>(
    {
      description: s.optional(s.string()),
      stopConditions: s.optional(s.array(s.lazy(() => updateExperimentTemplateStopConditionInputSchema))),
      targets: s.optional(
        s.record(
          s.string(),
          s.lazy(() => updateExperimentTemplateTargetInputSchema),
        ),
      ),
      actions: s.optional(
        s.record(
          s.string(),
          s.lazy(() => updateExperimentTemplateActionInputItemSchema),
        ),
      ),
      roleArn: s.optional(s.string()),
      logConfiguration: s.optional(s.lazy(() => updateExperimentTemplateLogConfigurationInputSchema)),
      experimentOptions: s.optional(s.lazy(() => updateExperimentTemplateExperimentOptionsInputSchema)),
      experimentReportConfiguration: s.optional(
        s.lazy(() => updateExperimentTemplateReportConfigurationInputSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
