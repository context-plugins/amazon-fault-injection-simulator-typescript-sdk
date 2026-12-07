import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the account targeting setting for experiment options. */
export const AccountTargeting = {
  SingleAccount: "single-account",
  MultiAccount: "multi-account",
} as const;
export type AccountTargeting = (typeof AccountTargeting)[keyof typeof AccountTargeting] | (string & {});

export const accountTargetingSchema: EnumSchema<AccountTargeting> =
  s.enumOf<AccountTargeting>(AccountTargeting);
