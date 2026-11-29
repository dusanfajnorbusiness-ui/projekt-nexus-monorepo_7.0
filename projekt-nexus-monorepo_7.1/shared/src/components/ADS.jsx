/* eslint-disable no-undef */
import React, { useEffect, useState, useMemo } from "react";
import { shouldShowAds } from "@shared/data/permissionsRegistry.js";
import { ADS_CONFIG, getRandomPromo } from "@shared/data/ADS_data.js";
import NexusKoFiPromo from "@shared/components/NexusKoFiPromo.jsx";
// import { SoundFX } from "@shared/utils/SoundEngine.js";
// import { trackEvent } from "@shared/utils/telemetry.js";

// Autonómne počítadlo inštancií reklám naprieč reláciou (resetuje sa pri plnom reštarte)
let globalAdInstanceCounter = 0;

export const ADS = ({ 
  slotKey = "TIERS", 
  userState = null, 
  userTier = null, 
  forcePromo = false,
  adMode = "AUTO" // "AUTO" (50/50) | "PROMO_ONLY" | "GOOGLE_ONLY"
}) => {
  const [adSenseFailed, setAdSenseFailed] = useState(false);

  // 🛡️ Autonómne pridelenie indexu inštancie pri mountnutí komponentu
  const currentInstanceIndex = useMemo(() => {
    globalAdInstanceCounter += 1;
    return globalAdInstanceCounter;
  }, []);

  // 🛡️ Logika striedania: Nepárne = Google Ads (1, 3, 5...), Párne = Nexus Promo (2, 4, 6...)
  const isPromoTurn = currentInstanceIndex % 2 === 0;

  // 🛡️ Autonómna extrakcia tieru: userTier > userState.tier > "QUEST"
  const resolvedTier = String(
    userTier || 
    userState?.tier || 
    userState?.membership || 
    userState?.role || 
    "QUEST"
  ).toUpperCase().trim();

  // 1. Ochranný štít: Platiaci operátori (PROMIUM / OMEGA / MASTER) reklamy nevidia
  if (!shouldShowAds(resolvedTier)) return null;

  const config = ADS_CONFIG[slotKey] || ADS_CONFIG.TIERS;
  if (!config) return null;

  // 🎲 Stabilný náhodný výber z 26 kampaní (Tiers / Packs / Services)
  const activePromo = useMemo(() => {
    return getRandomPromo(config.category || slotKey);
  }, [slotKey, config.category]);

  // Detekcia testovacích slotov pred schválením AdSense (prevencia HTTP 400)
  const isPendingApproval = 
    !config.googleSlot || 
    config.googleSlot === "1234567890" || 
    config.googleSlot === "0987654321" ||
    config.googleSlot === "1122334455";

  // ⚡ 2. ROZHODNUTIE O ZOBRAZENÍ (HYBRID 50/50 ALEBO FALLBACK):
  // Promo sa zobrazí ak:
  // - Je párny ťah (isPromoTurn === true)
  // - Je nastavené forcePromo alebo adMode === "PROMO_ONLY"
  // - AdSense zlyhal v sieti (adSenseFailed === true)
  // - Doména je v stave schvaľovania (isPendingApproval === true)
  const shouldRenderPromo = 
    forcePromo || 
    adMode === "PROMO_ONLY" || 
    adSenseFailed || 
    isPendingApproval || 
    (adMode === "AUTO" && isPromoTurn);

  if (shouldRenderPromo) {
    const promoVariant = (slotKey === "SHOP" || slotKey === "GRID" || slotKey === "hubGridBreaker") 
      ? "gridBreaker" 
      : "leaderboard";

    return (
      <NexusKoFiPromo
        variant={promoVariant}
        userState={userState}
        userTier={resolvedTier}
        promoData={activePromo}
      />
    );
  }

  // 2. Inicializácia Google AdSense push po načítaní do DOM
  useEffect(() => {
    if (!forcePromo) {
      try {
        if (typeof window !== "undefined" && window.adsbygoogle) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      } catch (err) {
        console.warn("[V20_ADS] AdSense push fallback to Internal Promo", err);
        setAdSenseFailed(true);
      }
    }
  }, [forcePromo]);

  // 📡 Telemetria: Záznam o zobrazení reklamného slotu
  useEffect(() => {
    if (shouldShowAds(resolvedTier)) {
      try {
        if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
          window.__NEXUS_TELEMETRY__("AD_IMPRESSION", { slotKey, userTier: resolvedTier, timestamp: Date.now() });
        }
      } catch (err) {
        console.warn("[V20_TELEMETRY] Telemetry standby fallback", err);
      }
    }
  }, [slotKey, resolvedTier]);

  // ⚡ 1. HYBRIDNÉ RIEŠENIE: Fallback na NexusKoFiPromo
  if (forcePromo || adSenseFailed) {
    return (
      <NexusKoFiPromo
        variant={slotKey === "hubGridBreaker" ? "gridBreaker" : "leaderboard"}
        userState={userState}
        userTier={resolvedTier}
      />
    );
  }

  // ⚡ 2. GOOGLE ADSENSE BLOK (Pevná výška min-h-[90px] proti CLS posunu)
  return (
    <div 
      id={config.slotId}
      className="w-full my-4 flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800/80 min-h-[90px] overflow-hidden"
    >
      <div className="w-full px-2 py-0.5 bg-zinc-900/40 text-[9px] font-mono text-zinc-600 flex justify-between">
        <span>SPONZOROVANÝ ODKAZ // GOOGLE ADS</span>
        <a 
          href="https://ko-fi.com/cybertech_architect/tiers" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-cyan-500 hover:underline"
        >
          Vypnúť reklamy (PROMIUM)
        </a>
      </div>
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: "90px" }}
        data-ad-client={config.googleClient}
        data-ad-slot={config.googleSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default ADS;