import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startExperimentExperimentOptionsInputSchema,
  type StartExperimentExperimentOptionsInput,
} from "./start-experiment-experiment-options-input.js";

export type ExperimentsRequest = {
  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken: string;
  /** The ID of the experiment template. */
  experimentTemplateId: string;
  experimentOptions?: StartExperimentExperimentOptionsInput;
  /** The tags to apply to the experiment. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const experimentsRequestSchema: Schema<ExperimentsRequest> = s.object<ExperimentsRequest>(
  {
    clientToken: s.string(),
    experimentTemplateId: s.string(),
    experimentOptions: s.optional(s.lazy(() => startExperimentExperimentOptionsInputSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
