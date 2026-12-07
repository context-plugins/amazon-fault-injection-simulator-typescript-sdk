import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account targeting setting for an experiment template. */
export const AccountTargetingExperimentTemplateExperimentOptions = {
  SingleAccount: "single-account",
  MultiAccount: "multi-account",
} as const;
export type AccountTargetingExperimentTemplateExperimentOptions =
  | (typeof AccountTargetingExperimentTemplateExperimentOptions)[keyof typeof AccountTargetingExperimentTemplateExperimentOptions]
  | (string & {});

export const accountTargetingExperimentTemplateExperimentOptionsSchema: EnumSchema<AccountTargetingExperimentTemplateExperimentOptions> =
  s.enumOf<AccountTargetingExperimentTemplateExperimentOptions>(
    AccountTargetingExperimentTemplateExperimentOptions,
  );
