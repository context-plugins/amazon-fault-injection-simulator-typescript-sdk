import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExperimentTemplateSummary = {
  /** The ID of the experiment template. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the experiment template. */
  arn?: string;
  /** The description of the experiment template. */
  description?: string;
  /** The time that the experiment template was created. */
  creationTime?: Date;
  /** The time that the experiment template was last updated. */
  lastUpdateTime?: Date;
  /** The tags for the experiment template. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentTemplateSummarySchema: Schema<ExperimentTemplateSummary> =
  s.object<ExperimentTemplateSummary>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastUpdateTime: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
