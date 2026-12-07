import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The account targeting setting for an experiment. */
export const AccountTargetingAwsFaultInjectionSimulatorExperimentsApi = {
  SingleAccount: "single-account",
  MultiAccount: "multi-account",
} as const;
export type AccountTargetingAwsFaultInjectionSimulatorExperimentsApi =
  | (typeof AccountTargetingAwsFaultInjectionSimulatorExperimentsApi)[keyof typeof AccountTargetingAwsFaultInjectionSimulatorExperimentsApi]
  | (string & {});

export const accountTargetingAwsFaultInjectionSimulatorExperimentsApiSchema: EnumSchema<AccountTargetingAwsFaultInjectionSimulatorExperimentsApi> =
  s.enumOf<AccountTargetingAwsFaultInjectionSimulatorExperimentsApi>(
    AccountTargetingAwsFaultInjectionSimulatorExperimentsApi,
  );
