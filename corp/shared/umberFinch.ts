import { BRAND_URL } from "./brand.ts";

export const UF_ARTICLE_PATH = "/claude-desktop-umber-finch";
export const UF_OFFER_PATH = "/claude-desktop-cleanup";
export const UF_THANKS_PATH = "/claude-desktop-cleanup/thanks";
export const UF_ARTICLE_URL = `${BRAND_URL}${UF_ARTICLE_PATH}`;
export const UF_OFFER_URL = `${BRAND_URL}${UF_OFFER_PATH}`;
export const UF_THANKS_URL = `${BRAND_URL}${UF_THANKS_PATH}`;

export const UF_ARTICLE_H1 =
  "Claude Desktop Hid an Encrypted Spy Module on Your Computer. Anthropic Only Pulled It After It Got Caught.";
export const UF_ARTICLE_TITLE =
  "Claude Desktop's Hidden Device Check, Called Spyware by Researchers | AgentHive Inc";
export const UF_ARTICLE_DESCRIPTION =
  "Researchers say Claude Desktop shipped an encrypted device check, Umber Finch. What it could inspect, what Anthropic said, which builds removed it, and a $99 check for one computer.";
export const UF_ARTICLE_OG_IMAGE = `${BRAND_URL}/og-umber-finch.png`;
export const UF_ARTICLE_OG_ALT =
  "Claude Desktop hid an encrypted spy module. Researchers called Umber Finch spyware.";
export const UF_LASTMOD = "2026-12-29";

export const UF_OFFER_H1 = "Claude Desktop check and cleanup — $99, one computer";
export const UF_OFFER_TITLE = "Claude Desktop Check and Cleanup, $99 | AgentHive Inc";
export const UF_OFFER_DESCRIPTION =
  "A $99 one-time check and cleanup of Claude Desktop and Umber Finch traces on one computer, with a short written report.";
export const UF_OFFER_OG_IMAGE = `${BRAND_URL}/og-claude-cleanup.png`;
export const UF_OFFER_OG_ALT = "Claude Desktop check and cleanup, $99, one computer, from AgentHive Inc.";

export const UF_THANKS_H1 = "Payment received";
export const UF_THANKS_TITLE = "Payment received | AgentHive Inc";
export const UF_THANKS_DESCRIPTION =
  "Thanks for paying for the $99 Claude Desktop check and cleanup. Book the remote session from the computer being checked.";

export const UF_GO_SLUG = "claude-cleanup";
export const UF_PRODUCT = "umberfinch99";
export const UF_STRIPE_URL = "https://buy.stripe.com/5kQ9ATbaY0ev4ax9mi2ZO2v";
export const UF_CAMPAIGN = "umber-finch-202612";
export const UF_CTA_LABEL = "Get the $99 check and cleanup";
export const UF_PAY_LABEL = "Pay $99 and book the check";

export function ufOfferHref(content: "article-mid" | "article-end"): string {
  const q = new URLSearchParams({
    utm_source: "agenthiveinc.com",
    utm_medium: "article",
    utm_campaign: UF_CAMPAIGN,
    utm_content: content,
  });
  return `${UF_OFFER_PATH}?${q.toString()}`;
}

export function ufCheckoutHref(from: string): string {
  return `/go/${UF_GO_SLUG}?from=${encodeURIComponent(from)}`;
}

export const UF_SOURCES = [
  {
    label:
      'Symbolic Software, "An Interactive Capability Map of Umber Finch, Claude\'s Spyware," December 29, 2026.',
    href: "https://symbolic.software/blog/2026-12-29-umber-finch/",
  },
  {
    label:
      'SiliconANGLE, Maria Deutscher, "Anthropic removes Claude Desktop module that collected user device data," December 28, 2026.',
    href: "https://siliconangle.com/2026/12/28/anthropic-removes-claude-desktop-module-that-collected-user-device-data/",
  },
  {
    label:
      'Unite.AI, Miles Okada, "LiteLoaderCC Verifies Umber Finch Removal From Claude Desktop," December 28, 2026.',
    href: "https://www.unite.ai/liteloadercc-verifies-umber-finch-removal-from-claude-desktop/",
  },
  {
    label:
      'Enjoy, "Claude Desktop had a hidden device check. How to see if yours ran, and remove it," December 28, 2026.',
    href: "https://enjoy.dev/blog/claude-desktop-umber-finch/",
  },
  {
    label:
      'gHacks, Arthur Kay, "Claude Desktop Ran a Hidden Device Check on Some Accounts, and Anthropic Has Now Removed It," December 29, 2026.',
    href: "https://www.ghacks.net/2026/12/29/claude-desktop-umber-finch-device-check/",
  },
  {
    label:
      'LayoutXML, Umber Finch check, and issue #7, "Windows MSIX 20.5529.0 contains Umber Finch but is missing from the log version check," opened December 29, 2026; owner reply the same day says it is not independently confirmed.',
    href: "https://github.com/LayoutXML/Umber-Finch-check",
    extraHref: "https://github.com/LayoutXML/Umber-Finch-check/issues/7",
  },
] as const;

export const UF_DISCLAIMER =
  'AgentHive Inc is not affiliated with Anthropic. Claude is Anthropic\'s product. "Spyware" is the characterization used by Symbolic Software and is our opinion of a hidden, encrypted, server-unlocked device check. It is not a finding that the module recorded keystrokes or read chats.';

export const UF_OFFER_INCLUDED = [
  "See whether Claude Desktop is installed, which version it is, and whether that build still contains umber-finch.bin",
  "Look for local traces that show whether the check ran",
  "Update Claude Desktop to a build without the module, or remove Claude Desktop and its leftover data and saved device token, whichever you choose",
  "Review Claude's operating-system permissions and revoke the ones you want removed",
  "Send you a short written report",
] as const;

export const UF_OFFER_LIMITS = [
  "It cannot delete, retrieve, or change data already sent to Anthropic. Only Anthropic can say whether the check ran on a given computer, which fields it requested, and what it kept.",
  "It cannot prove the check never ran. Missing local files are not proof, because logs rotate, records can be deleted, and a reinstall can clear the folder.",
  "The module was removed from the builds reported clean on December 28, 2026: 19.39161.8 and 20.3155.2. A GitHub issue opened December 29, 2026 says Windows 20.5529.0 still contained it. The repository owner said that report was not independently confirmed. The inspection checks the installed build itself rather than relying on the version number alone.",
  "It is not a promise about bans, account status, or future Anthropic updates.",
  "It does not include keystroke analysis or chat recovery. The public research says the module counted keyboard and mouse activity and did not record which keys were typed, and Anthropic said it did not read chats.",
] as const;
