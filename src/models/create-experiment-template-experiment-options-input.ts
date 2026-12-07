import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountTargetingSchema, type AccountTargeting } from "./account-targeting.js";
import {
  emptyTargetResolutionModeSchema,
  type EmptyTargetResolutionMode,
} from "./empty-target-resolution-mode.js";

export type CreateExperimentTemplateExperimentOptionsInput = {
  /** Specifies the account targeting setting for experiment options. */
  accountTargeting?: AccountTargeting;
  /** Specifies the empty target resolution mode for experiment options. */
  emptyTargetResolutionMode?: EmptyTargetResolutionMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExperimentTemplateExperimentOptionsInputSchema: Schema<CreateExperimentTemplateExperimentOptionsInput> =
  s.object<CreateExperimentTemplateExperimentOptionsInput>(
    {
      accountTargeting: s.optional(s.lazy(() => accountTargetingSchema)),
      emptyTargetResolutionMode: s.optional(s.lazy(() => emptyTargetResolutionModeSchema)),
    },
    { additionalProperties: s.json() },
  );
