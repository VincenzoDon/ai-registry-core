import { main } from "./consolidate.js";

// REGISTRY_SITE_URL is the base URL a build served somewhere other than
// production is reached at, which CI sets for the GitHub Pages preview. An
// empty value reads as unset.
await main({ siteUrl: process.env.REGISTRY_SITE_URL || undefined });
