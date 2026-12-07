import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { experimentActionSchema, type ExperimentAction } from "./experiment-action.js";
import {
  experimentLogConfigurationSchema,
  type ExperimentLogConfiguration,
} from "./experiment-log-configuration.js";
import { experimentOptionsSchema, type ExperimentOptions } from "./experiment-options.js";
import {
  experimentReportConfigurationSchema,
  type ExperimentReportConfiguration,
} from "./experiment-report-configuration.js";
import { experimentReportSchema, type ExperimentReport } from "./experiment-report.js";
import { experimentStateSchema, type ExperimentState } from "./experiment-state.js";
import { experimentStopConditionSchema, type ExperimentStopCondition } from "./experiment-stop-condition.js";
import { experimentTargetSchema, type ExperimentTarget } from "./experiment-target.js";

export type Experiment = {
  /** The ID of the experiment. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the experiment. */
  arn?: string;
  /** The ID of the experiment template. */
  experimentTemplateId?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that grants the FIS service permission to perform
   * service actions on your behalf.
   */
  roleArn?: string;
  state?: ExperimentState;
  /** The targets for the experiment. */
  targets?: Record<string, ExperimentTarget>;
  /** The actions for the experiment. */
  actions?: Record<string, ExperimentAction>;
  /** The stop conditions for the experiment. */
  stopConditions?: ExperimentStopCondition[];
  /** The time that the experiment was created. */
  creationTime?: Date;
  /** The time that the experiment started. */
  startTime?: Date;
  /** The time that the experiment ended. */
  endTime?: Date;
  /** The tags for the experiment. */
  tags?: Record<string, string>;
  logConfiguration?: ExperimentLogConfiguration;
  experimentOptions?: ExperimentOptions;
  /** The count of target account configurations for the experiment. */
  targetAccountConfigurationsCount?: number;
  experimentReportConfiguration?: ExperimentReportConfiguration;
  experimentReport?: ExperimentReport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentSchema: Schema<Experiment> = s.object<Experiment>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    experimentTemplateId: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    state: s.optional(s.lazy(() => experimentStateSchema)),
    targets: s.optional(
      s.record(
        s.string(),
        s.lazy(() => experimentTargetSchema),
      ),
    ),
    actions: s.optional(
      s.record(
        s.string(),
        s.lazy(() => experimentActionSchema),
      ),
    ),
    stopConditions: s.optional(s.array(s.lazy(() => experimentStopConditionSchema))),
    creationTime: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    logConfiguration: s.optional(s.lazy(() => experimentLogConfigurationSchema)),
    experimentOptions: s.optional(s.lazy(() => experimentOptionsSchema)),
    targetAccountConfigurationsCount: s.optional(s.int()),
    experimentReportConfiguration: s.optional(s.lazy(() => experimentReportConfigurationSchema)),
    experimentReport: s.optional(s.lazy(() => experimentReportSchema)),
  },
  { additionalProperties: s.json() },
);
