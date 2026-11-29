/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER UI COMPONENT)
// Súbor: @shared/components/NexusKoFiPromo.jsx
// CORE_VERSION: NEXUS-PROMO V20.95
// Status: 100% GROUNDED // CYBER-BRUTALISM CONVERTER // ZERO RUNTIME RISK
// ============================================================================

import React, { useEffect } from "react";
import { Zap, Crown, ShieldAlert, ArrowRight, Sparkles } from "lucide-react";

// ============================================================================
// ⚠️ OSTRÉ LOKÁLNE IMPORTY (V20 MONOREPO ALIASES)
// ============================================================================
import { shouldShowAds } from "@shared/data/permissionsRegistry.js";
// import { SoundFX } from "@shared/utils/SoundEngine.js";
// import { trackEvent } from "@shared/utils/telemetry.js";

export const NexusKoFiPromo  = ({
  variant = "leaderboard", // "leaderboard" | "gridBreaker"
  userState = null,
  userTier = null,
  promoData = null,
  className = "",
  forceShow = false,
}) => {
 // 1. Záchranné načítanie identity priamo z úložiska prehliadača
  const storedUser = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("nexus_active_identity") || "{}")
    : {};

  // 2. Defenzívna extrakcia tieru: prop userTier > prop userState > localStorage > QUEST
  const cleanTier = String(
    userTier || 
    userState?.tier || 
    userState?.membership || 
    userState?.role || 
    storedUser?.tier ||
    storedUser?.membership ||
    "QUEST"
  ).toUpperCase().trim();

  // 3. Exaktný zoznam platených operátorov s nulovou toleranciou reklamy
  const isPremiumUser = [
    "PRO", "PROMIUM",
    "OMEGA", "OMEGAMIUM",
    "MASTER", "MASTERMIUM",
    "ARCHITECT", "ADMIN", "MODERATOR"
  ].includes(cleanTier);

  // Ak je operátor prémiový a nejde o explicitný test (forceShow), okamžite zhasnúť komponent
  if (!forceShow && isPremiumUser) {
    return null;
  }

  // 4. Overenie cez permissionsRegistry (pre FREE a QUEST)
  const isAdEligible = shouldShowAds ? shouldShowAds(cleanTier) : true;
  if (!forceShow && !isAdEligible) {
    return null;
  }

  // 🛡️ DYNAMICKÝ PAYLOAD Z 26 KAMPANÍ ALEBO PÔVODNÝ STATICKÝ FALLBACK
  const targetUrl = promoData?.link || "https://ko-fi.com/cybertech_architect/tiers";
  const accent = promoData?.accentColor || (variant === "gridBreaker" ? "#FFD700" : "#00FF00");
  const promoTag = promoData?.tag || (variant === "gridBreaker" ? "QUEST & FREE RELÁCIA OBSAHUJE REKLAMY" : "PROMIUM PROTOKOL");
  const promoTitle = promoData?.title || (variant === "gridBreaker" ? "Prestaň si Matrix prenajímať ➔ Vlastni kľúč k celému OS Genesis" : "Odstráň reklamný šum a získaj plný Root Access");
  const promoDesc = promoData?.desc || "Plné členstvo eliminuje 100 % reklamných slotov, odomyká Master Media Player, sťahovanie PDF archívov a priamy prístup do Strojovne.";
  const promoBtn = promoData?.btnText || (variant === "gridBreaker" ? "VYPNÚŤ REKLAMY (UPGRADE)" : "ODOMKNÚŤ PROMIUM");

  // 📡 2. TELEMETRIA: Záznam o impresii promo terminálu (bezpečný fallback)
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
        window.__NEXUS_TELEMETRY__("MEMBERSHIP_PROMO_IMPRESSION", {
          variant,
          userTier: cleanTier,
          timestamp: Date.now(),
        });
      }
    } catch (_) {}
  }, [variant, cleanTier]);

  // 🎵 ZVUKOVÝ MANAŽMENT & TELEMETRIA
  const handleCtaHover = () => {
    try {
      if (SoundFX?.hover) SoundFX.hover();
    } catch (_) {}
  };

  

  const handleCtaClick = () => {
    try {
      if (SoundFX?.click) SoundFX.click();
      if (typeof window !== "undefined" && window.__NEXUS_TELEMETRY__) {
        window.__NEXUS_TELEMETRY__("MEMBERSHIP_PROMO_CLICK", {
          variant,
          userTier: cleanTier,
          targetUrl: targetUrl,
        });
      }
    } catch (_) {}
  };

  // ==========================================================================
  // 📐 VARIANTA A: HORIZONTÁLNY TOP LEADERBOARD
  // ==========================================================================
  if (variant === "leaderboard") {
    return (
      <aside
        aria-label="Systémové oznámenie o členstve"
        className={`w-full my-6 bg-black/90 border border-zinc-800 rounded-2xl p-4 md:p-5 relative overflow-hidden backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-300 hover:border-zinc-700 ${className}`}
        style={{ borderLeft: `4px solid ${accent}` }}
      >
        {/* Kinetická žiara na pozadí */}
        <div 
          className="absolute -left-10 -top-10 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-20"
          style={{ backgroundColor: accent }}
        />

        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
          <div 
            className="w-10 h-10 rounded-xl bg-zinc-950 border flex items-center justify-center shrink-0 shadow-lg"
            style={{ borderColor: `${accent}40` }}
          >
            <Zap size={20} style={{ color: accent }} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span 
                className="text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded border"
                style={{ color: accent, backgroundColor: `${accent}15`, borderColor: `${accent}30` }}
              >
                {promoTag}
              </span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                STATUS: ACTIVE_PAYLOAD
              </span>
            </div>
            <h4 className="text-sm font-bold font-mono text-white tracking-wide uppercase mt-1 truncate">
              {promoTitle}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto justify-end shrink-0">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            onMouseEnter={handleCtaHover}
            className="w-full md:w-auto px-5 py-2.5 rounded-xl text-black font-mono font-black text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shrink-0 hover:opacity-95 hover:shadow-lg"
            style={{ backgroundColor: accent }}
          >
            <span>{promoBtn}</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </aside>
    );
  }

  // ==========================================================================
  // 📐 VARIANTA B: IN-FEED GRID BREAKER (DÁTOVO NASÝTENÝ MONOLIT)
  // ==========================================================================
  return (
    <aside
      aria-label="Systémové oznámenie o obmedzení bezplatnej relácie"
      className={`w-full my-4 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 border border-zinc-800/90 rounded-2xl p-4 sm:p-5 relative overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-zinc-700 group ${className}`}
      style={{ borderLeft: `4px solid ${accent}` }}
    >
      {/* Vodoznak ikony v pozadí - orezaný a zmenšený, aby nerozhadzoval layout */}
      <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
        <Crown size={110} style={{ color: accent }} />
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        {/* HORNÁ LIŠTA: ŠTÍTOK + TIER */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/60 pb-2.5">
          <div 
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[8px] font-mono font-black uppercase tracking-widest border"
            style={{ color: accent, backgroundColor: `${accent}15`, borderColor: `${accent}30` }}
          >
            <ShieldAlert size={11} />
            <span className="truncate max-w-[140px]">{promoTag}</span>
          </div>
          <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest shrink-0">
            TIER: {cleanTier === "QUEST" ? "FREE" : cleanTier}
          </div>
        </div>

        {/* STREDNÝ BLOK: TITULOK A POPIS */}
        <div className="min-w-0">
          <h3 className="text-sm font-black font-mono text-white tracking-wide uppercase line-clamp-2 leading-snug">
            {promoTitle}
          </h3>

          <p className="text-[11px] font-mono text-zinc-400 mt-1.5 leading-relaxed line-clamp-3">
            {promoDesc}
          </p>
        </div>

        {/* SPODNÁ LIŠTA: AKČNÉ TLAČIDLO NA PLNOU ŠÍRKU S NEÓNOM */}
        <div className="pt-1 w-full">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            onMouseEnter={handleCtaHover}
            className="w-full py-2.5 px-4 rounded-xl text-black font-mono font-black text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 hover:opacity-95 hover:shadow-lg active:scale-[0.98]"
            style={{ backgroundColor: accent }}
          >
            <Sparkles size={13} className="shrink-0" />
            <span className="truncate">{promoBtn}</span>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default NexusKoFiPromo;