import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the safety lever. */
export const StatusAwsFaultInjectionSimulatorSafetyLeversApi = {
  Disengaged: "disengaged",
  Engaged: "engaged",
  Engaging: "engaging",
} as const;
export type StatusAwsFaultInjectionSimulatorSafetyLeversApi =
  | (typeof StatusAwsFaultInjectionSimulatorSafetyLeversApi)[keyof typeof StatusAwsFaultInjectionSimulatorSafetyLeversApi]
  | (string & {});

export const statusAwsFaultInjectionSimulatorSafetyLeversApiSchema: EnumSchema<StatusAwsFaultInjectionSimulatorSafetyLeversApi> =
  s.enumOf<StatusAwsFaultInjectionSimulatorSafetyLeversApi>(StatusAwsFaultInjectionSimulatorSafetyLeversApi);
