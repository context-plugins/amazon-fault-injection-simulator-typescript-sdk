import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  experimentTemplateActionSchema,
  type ExperimentTemplateAction,
} from "./experiment-template-action.js";
import {
  experimentTemplateExperimentOptionsSchema,
  type ExperimentTemplateExperimentOptions,
} from "./experiment-template-experiment-options.js";
import {
  experimentTemplateLogConfigurationSchema,
  type ExperimentTemplateLogConfiguration,
} from "./experiment-template-log-configuration.js";
import {
  experimentTemplateReportConfigurationSchema,
  type ExperimentTemplateReportConfiguration,
} from "./experiment-template-report-configuration.js";
import {
  experimentTemplateStopConditionSchema,
  type ExperimentTemplateStopCondition,
} from "./experiment-template-stop-condition.js";
import {
  experimentTemplateTargetSchema,
  type ExperimentTemplateTarget,
} from "./experiment-template-target.js";

export type ExperimentTemplate = {
  /** The ID of the experiment template. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the experiment template. */
  arn?: string;
  /** The description for the experiment template. */
  description?: string;
  /** The targets for the experiment. */
  targets?: Record<string, ExperimentTemplateTarget>;
  /** The actions for the experiment. */
  actions?: Record<string, ExperimentTemplateAction>;
  /** The stop conditions for the experiment. */
  stopConditions?: ExperimentTemplateStopCondition[];
  /** The time the experiment template was created. */
  creationTime?: Date;
  /** The time the experiment template was last updated. */
  lastUpdateTime?: Date;
  /** The Amazon Resource Name (ARN) of an IAM role. */
  roleArn?: string;
  /** The tags for the experiment template. */
  tags?: Record<string, string>;
  logConfiguration?: ExperimentTemplateLogConfiguration;
  experimentOptions?: ExperimentTemplateExperimentOptions;
  /** The count of target account configurations for the experiment template. */
  targetAccountConfigurationsCount?: number;
  experimentReportConfiguration?: ExperimentTemplateReportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateSchema: Schema<ExperimentTemplate> = s.object<ExperimentTemplate>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    targets: s.optional(
      s.record(
        s.string(),
        s.lazy(() => experimentTemplateTargetSchema),
      ),
    ),
    actions: s.optional(
      s.record(
        s.string(),
        s.lazy(() => experimentTemplateActionSchema),
      ),
    ),
    stopConditions: s.optional(s.array(s.lazy(() => experimentTemplateStopConditionSchema))),
    creationTime: s.optional(s.dateTime()),
    lastUpdateTime: s.optional(s.dateTime()),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    logConfiguration: s.optional(s.lazy(() => experimentTemplateLogConfigurationSchema)),
    experimentOptions: s.optional(s.lazy(() => experimentTemplateExperimentOptionsSchema)),
    targetAccountConfigurationsCount: s.optional(s.int()),
    experimentReportConfiguration: s.optional(s.lazy(() => experimentTemplateReportConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
