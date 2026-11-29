/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (HYBRID CHAMELEON ADS V20.95)
// Súbor: @shared/components/ADS.jsx
// Status: 100% GROUNDED // 50/50 HYBRID (ADSENSE + KO-FI PROMO) // SHIELD ACTIVE
// ============================================================================

import React, { useEffect, useState, useMemo } from "react";
import { shouldShowAds } from "@shared/data/permissionsRegistry.js";
import { ADS_CONFIG, getRandomPromo } from "@shared/data/ADS_data.js";
import NexusKoFiPromo from "@shared/components/NexusKoFiPromo.jsx";
// import { SoundFX } from "@shared/utils/SoundEngine.js";
// import { trackEvent } from "@shared/utils/telemetry.js";

export const CORE_VERSION = "SH-ADS-CHAMELEON V20.95";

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

// 1. Záchranné prečítanie prihláseného operátora priamo z prehliadača (ak neprišli props)
  const storedUser = typeof window !== "undefined"
    ? (() => {
        try {
          return JSON.parse(localStorage.getItem("nexus_active_identity") || "{}");
        } catch (_) {
          return {};
        }
      })()
    : {};

  // 2. Defenzívna extrakcia tieru: props > localStorage > QUEST
  const resolvedTier = String(
    userTier || 
    userState?.tier || 
    userState?.membership || 
    userState?.role || 
    storedUser?.tier ||
    storedUser?.membership ||
    "QUEST"
  ).toUpperCase().trim();

  // 3. Vodotesný zoznam prémiových hodností, ktoré NIKDY nesmú vidieť reklamu
  const isPremiumUser = [
    "PRO", "PROMIUM",
    "OMEGA", "OMEGAMIUM",
    "MASTER", "MASTERMIUM",
    "ARCHITECT", "ADMIN", "MODERATOR"
  ].includes(resolvedTier);

  // Ak je operátor prémiový (ako tvoja OMEGA), okamžitý Kill-Switch (0 reklám v celom OS)
  if (isPremiumUser) return null;

  // 4. Overenie pre QUEST a FREE cez permissionsRegistry
  if (typeof shouldShowAds === "function" && !shouldShowAds(resolvedTier)) {
    return null;
  }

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
    // Ak bude v budúcnosti aktívna telemetrická sonda:
    // if (typeof trackEvent === "function") {
    //   trackEvent("ad_view", { slot: slotKey, mode: shouldRenderPromo ? "PROMO" : "GOOGLE" });
    // }
  }, [slotKey, shouldRenderPromo]);

  // ==========================================
  // ⚡ GOOGLE ADSENSE VYKRESLENIE (Fallback Protected)
  // ==========================================
  return (
    <div 
      className={`w-full flex justify-center items-center my-4 overflow-hidden relative ${config.containerClass || ""}`}
      style={{ minHeight: config.minHeight || "90px" }}
    >
      <ins
        className="adsbygoogle block w-full text-center"
        style={config.style || { display: "block" }}
        data-ad-client={config.client || "ca-pub-XXXXXXXXXXXXXXXX"} // Doplní sa ostré ID z ADS_data.js
        data-ad-slot={config.googleSlot}
        data-ad-format={config.format || "auto"}
        data-full-width-responsive={config.responsive !== false ? "true" : "false"}
      />
    </div>
  );
};

export default ADS;