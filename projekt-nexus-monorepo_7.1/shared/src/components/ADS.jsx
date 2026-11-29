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

// ⚡⚡⚡ ZAČIATOK OPRAVA: TELEMETRIA, KLIKY A DOUBLE-STACK DVOJICA ⚡⚡⚡
  // 📊 1. POMOCNÉ POČÍTADLO STATISTÍK (LocalStorage + Telemetria)
  const trackAdEvent = (type, details = {}) => {
    try {
      const storageKey = "nexus_ads_telemetry_v20";
      const currentStats = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const slotStats = currentStats[slotKey] || { impressions: 0, promoClicks: 0, googleClicks: 0 };

      if (type === "IMPRESSION") slotStats.impressions += 1;
      if (type === "PROMO_CLICK") slotStats.promoClicks += 1;
      if (type === "GOOGLE_CLICK") slotStats.googleClicks += 1;

      currentStats[slotKey] = slotStats;
      localStorage.setItem(storageKey, JSON.stringify(currentStats));

      if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
        window.__NEXUS_TELEMETRY__(type, { slotKey, userTier: resolvedTier, ...details, timestamp: Date.now() });
      }
    } catch (e) {
      console.warn("[V20_TELEMETRY] Failed to write telemetry", e);
    }
  };

  // Konzolová diagnostická sonda pre Architekta (F12 -> window.__NEXUS_ADS_STATS__())
  if (typeof window !== "undefined") {
    window.__NEXUS_ADS_STATS__ = () => {
      console.table(JSON.parse(localStorage.getItem("nexus_ads_telemetry_v20") || "{}"));
    };
  }

  // 📡 2. MERANIE ZOBRAZENÍ (IMPRESSION TRACKER)
  useEffect(() => {
    trackAdEvent("IMPRESSION", { mode: adMode });
  }, [slotKey, resolvedTier]);

  // 🖱️ 3. RADAR NA GOOGLE ADS KLIKNUTIA (Iframe Blur Detector)
  const [isOverGoogleAd, setIsOverGoogleAd] = useState(false);
  useEffect(() => {
    const handleWindowBlur = () => {
      if (isOverGoogleAd) {
        trackAdEvent("GOOGLE_CLICK", { vendor: "ADSENSE" });
        console.log(`%c[ADS_RADAR] Google Ad Click detegovaný v slote: ${slotKey}`, "color: #00FFFF; font-weight: bold;");
      }
    };
    window.addEventListener("blur", handleWindowBlur);
    return () => window.removeEventListener("blur", handleWindowBlur);
  }, [isOverGoogleAd, slotKey]);

  // 🚀 4. INICIALIZÁCIA GOOGLE ADSENSE
  useEffect(() => {
    if (!forcePromo && !isPendingApproval && !adSenseFailed) {
      try {
        if (typeof window !== "undefined" && window.adsbygoogle) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      } catch (err) {
        console.warn("[V20_ADS] AdSense push fallback to Internal Promo", err);
        setAdSenseFailed(true);
      }
    }
  }, [forcePromo, isPendingApproval, adSenseFailed]);

  // 🎨 URČENIE VARIANTU PROMA
  const promoVariant = (slotKey === "SHOP" || slotKey === "GRID" || slotKey === "hubGridBreaker") 
    ? "gridBreaker" 
    : "leaderboard";

  // ⚡⚡⚡ 5. DOUBLE-STACK RENDERER: DVOJICA PRIAMO POD SEBOU ⚡⚡⚡
  return (
    <div className="w-full flex flex-col gap-3 my-4 animate-in fade-in duration-500">
      
      {/* 🟢 VRCH DVOJICE: GOOGLE ADSENSE (ALEBO ZÁLOŽNÝ AUDIT SHIELD) */}
      {!forcePromo && adMode !== "PROMO_ONLY" && !adSenseFailed && !isPendingApproval ? (
        <div 
          id={config.slotId}
          onMouseEnter={() => setIsOverGoogleAd(true)}
          onMouseLeave={() => setIsOverGoogleAd(false)}
          className="w-full flex flex-col items-center justify-center bg-zinc-950 border border-zinc-800/80 min-h-[90px] overflow-hidden rounded-xl shadow-lg"
        >
          <div className="w-full px-3 py-1 bg-zinc-900/60 text-[9px] font-mono text-zinc-500 flex justify-between items-center border-b border-zinc-800/50">
            <span className="tracking-widest uppercase">SPONZOROVANÝ ODKAZ // GOOGLE ADSENSE</span>
            <a 
              href="https://ko-fi.com/cybertech_architect/tiers" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-cyan-400 hover:text-cyan-300 hover:underline"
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
      ) : null}

      {/* 👑 SPODOK DVOJICE: NEXUS KO-FI PROMO S MERANÍM KLIKNUTÍ */}
      {adMode !== "GOOGLE_ONLY" && (
        <div 
          onClick={() => trackAdEvent("PROMO_CLICK", { campaign: activePromo?.title || "NEXUS_INTERNAL" })}
          className="w-full cursor-pointer transition-transform hover:scale-[1.005]"
        >
          <NexusKoFiPromo
            variant={promoVariant}
            userState={userState}
            userTier={resolvedTier}
            promoData={activePromo}
          />
        </div>
      )}

    </div>
  );
};

export default ADS;