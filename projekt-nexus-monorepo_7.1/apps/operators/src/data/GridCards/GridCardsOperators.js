/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (OPERATORS TIERS & CDN BG V20.95)
// Súbor: @operators/data/GridCards/GridCardsOperators.js
// Status: 100% GROUNDED // OSTRÝ SUPABASE CDN REGISTER // ZERO LEGACY URLS
// ============================================================================

export const CORE_VERSION = "OP-TIERS-DATA V20.95";

// 🌐 Ostrá Supabase CDN základňa pre všetky nové formáty kartičiek
export const CDN_OPERATOR_BG_BASE =
  "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/operatorCardBackgrounds/operator-card-backgrounds";

/**
 * V20 UNIFIED BANNER FORMAT: Všetky karty majú striktne 16x9 (alebo 1x1)
 */
export const getOperatorCardImage = (tier = "free", ratio = "16x9") => {
  const cleanTier = String(tier || "free").toLowerCase().trim();
  return `${CDN_OPERATOR_BG_BASE}/operator-card_${cleanTier}_${ratio}.jpg`;
};

// Zjednotený register feedov pre všetkých 8 operátorov (QUEST, FREE, PRO, OMEGA, MASTER, ARCHITECT, ADMIN, MODERATOR)
export const OPERATOR_TIER_FEEDS = {
  QUEST: `${CDN_OPERATOR_BG_BASE}/operator-card_quest_16x9.jpg`,
  FREE: `${CDN_OPERATOR_BG_BASE}/operator-card_free_16x9.jpg`,
  PRO: `${CDN_OPERATOR_BG_BASE}/operator-card_pro_16x9.jpg`,
  OMEGA: `${CDN_OPERATOR_BG_BASE}/operator-card_omega_16x9.jpg`,
  MASTER: `${CDN_OPERATOR_BG_BASE}/operator-card_master_16x9.jpg`,
  ARCHITECT: `${CDN_OPERATOR_BG_BASE}/operator-card_architect_16x9.jpg`,
  ADMIN: `${CDN_OPERATOR_BG_BASE}/operator-card_admin_16x9.jpg`,
  MODERATOR: `${CDN_OPERATOR_BG_BASE}/operator-card_moderator_16x9.jpg`,
};

export const getOperatorTierFeed = (tier) => {
  const cleanTier = String(tier || "FREE").toUpperCase().trim();
  return OPERATOR_TIER_FEEDS[cleanTier] || OPERATOR_TIER_FEEDS.FREE;
};