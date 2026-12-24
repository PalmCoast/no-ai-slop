import { BRAND_NAME, BRAND_URL, DANIEL_LINKEDIN_URL, LEGAL_NAME } from "./brand.ts";

/** Verified bio facts only. Do not add employers, degrees, or certifications here. */
export const DANIEL_NAME = "Daniel Graham";
export const DANIEL_JOB_TITLE = `Founder, ${BRAND_NAME}`;
export const DANIEL_URL = `${BRAND_URL}/about`;
export const DANIEL_ID = `${DANIEL_URL}#daniel-graham`;
export const DANIEL_BIO = `${DANIEL_NAME} is Founder of ${BRAND_NAME} (${LEGAL_NAME}) in Palm Coast, Florida. He has 20+ years of enterprise IT, telecom, and production AI delivery across Fortune 100 organizations.`;
export const DANIEL_SAME_AS = [DANIEL_LINKEDIN_URL] as const;
export const DANIEL_VERIFIED_TRAINING = {
  name: "Google Cloud Agent Governance and Security skill badge",
  url: "https://www.skills.google/public_profiles/c4f723a3-ba92-44f1-bca0-4a4a4e62e825/badges/30032305",
} as const;
