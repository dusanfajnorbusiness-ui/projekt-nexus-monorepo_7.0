/* eslint-disable no-undef */
import React from "react";
import { Shield, Terminal } from "lucide-react";

// ============================================================================
// ⚠️ OSTRÉ PRODUKČNÉ IMPORTY (V20 KÁNON)
// ============================================================================
import { ADS } from "@shared/components/ADS.jsx";
import { SoundFX } from "@shared/utils/SoundEngine.js";
import { checkPermission } from "@shared/data/permissionsRegistry.js";
import { DIMENSION_DESCRIPTIONS } from "@main-web/data/DimensionDescriptions.js";
import { NODE_STATUS_REGISTRY } from "@main-web/data/NodeStatusRegistry.js";

// Dátový register GridCards
import {
  HOMEPAGE_CARD_IMAGES,
  UI_SPACE_NAMES,
  DIMENSION_TAGS,
  FALLBACK_DESCRIPTIONS,
} from "@main-web/data/GridCards/HomePageGridCard.js";

export const CORE_VERSION = "C-HOMEPAGE-GRID-CARD V20.95";

// ============================================================================
// ⚡ VIZUÁLNY TACHOMETER (Počet uzlov)
// ============================================================================
export const ContentTachometer = ({ dimensionId, currentNodes, maxNodes = 100 }) => {
  const size = 46;
  const cRadius = 19;
  const stroke = 3.5;
  const center = size / 2;
  const circumference = cRadius * 2 * Math.PI;
  const percent = Math.round((currentNodes / maxNodes) * 100);
  const visualValue = Math.min(percent, 100);
  const strokeDashoffset = circumference - (visualValue / 100) * circumference;

  let color = "#ef4444";
  if (percent >= 50 && percent < 80) color = "#f97316";
  if (percent >= 80 && percent <= 100) color = "#39FF14";
  if (percent > 100) color = "#00FFFF";

  return (
    <div
      className="relative flex items-center justify-center bg-black/80 rounded-full shadow-lg border border-white/10 shrink-0 cursor-help group/tacho backdrop-blur-md"
      title={`Sektor ${dimensionId}: Dekódovaných ${currentNodes} z ${maxNodes} uzlov`}
    >
      <svg height={size} width={size} className="-rotate-90">
        <circle
          stroke="rgba(255,255,255,0.08)"
          fill="transparent"
          strokeWidth={stroke}
          r={cRadius}
          cx={center}
          cy={center}
        />
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={cRadius}
          cx={center}
          cy={center}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center leading-none group-hover/tacho:scale-110 transition-transform">
        <span className="text-[9px] font-black" style={{ color }}>
          {percent}%
        </span>
        <span className="text-[6px] font-mono font-bold text-white/50">
          {currentNodes}/{maxNodes}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 🧩 HLAVNÝ EXPORT KOMPONENTU GRID MATRIX
// ============================================================================
export const HomePageGridCard = ({
  filteredItems = [],
  viewMode = "GRID_MD",
  currentUser = {},
  getTierForNode,
  getActualOnlineNodesCount,
  navigateMatrix,
  navigate,
  setActiveTab,
  setShowUplink,
}) => {
  return (
    <>
      {filteredItems.map((item, index) => {
        // Status z Registra (Aj pre ID aj pre SYS)
        const isOnline =
          typeof NODE_STATUS_REGISTRY !== "undefined" &&
          NODE_STATUS_REGISTRY[
            `${item.id}${item.type === "DIMENSION" || item.id.includes("SYS") ? "_CORE" : ""}`
          ] === "ONLINE";

        const uiSpace = UI_SPACE_NAMES[item.id] || "NEXUS UI SPACE";
        const isEligibleForTacho = item.id.startsWith("ID");
        const isList = viewMode === "LIST";

        const tierData =
          typeof getTierForNode === "function"
            ? getTierForNode(item.id)
            : { level: "FREE", color: "#00FFFF" };

        const isLocked =
          typeof checkPermission === "function"
            ? !checkPermission(currentUser, tierData.level)
            : false;

        let tooltipDesc = "Sémantický uzol pre správu tokov.";
        if (
          typeof DIMENSION_DESCRIPTIONS !== "undefined" &&
          DIMENSION_DESCRIPTIONS[item.id]?.desc
        ) {
          tooltipDesc = DIMENSION_DESCRIPTIONS[item.id].desc;
        } else if (FALLBACK_DESCRIPTIONS[item.id]) {
          tooltipDesc = FALLBACK_DESCRIPTIONS[item.id];
        }

        const dimTag = DIMENSION_TAGS[item.id] || {
          short: String(item.id || "").replace(g, ""),
          full: "System Module",
          color: item.color || "#FF003C",
        };
        const cardImg = HOMEPAGE_CARD_IMAGES[item.id] || null;

        const handleCardAction = (e) => {
          if (e && typeof e.stopPropagation === "function") e.stopPropagation();

          // 1. Zvukový efekt
          if (typeof SoundFX !== "undefined" && SoundFX.click) SoundFX.click();

          // 2. Cieľová URL adresa
          let targetUrl = item.id;
          if (item.id === "SYS01") targetUrl = "video_nodes";
          else if (item.id === "SYS02") targetUrl = "video_mentoring";
          else if (item.id === "SYS03") targetUrl = "nexus_img_gallery";
          else if (item.id === "SYS04") targetUrl = "nexus_video_gallery";
          else if (item.id === "SYS05") targetUrl = "sys05-directory";

          // 3. Aktivácia tabu
          if (typeof setActiveTab === "function") setActiveTab(targetUrl);

          // 4. Soft-routing cez navigateMatrix alebo priamy fallback
          if (typeof navigateMatrix === "function") {
            navigateMatrix(e, `/${targetUrl}`, targetUrl);
          } else if (typeof navigate === "function") {
            navigate(`/${targetUrl}`);
            window.dispatchEvent(new Event("popstate"));
            window.scrollTo(0, 0);
          }
        };

        return (
          <React.Fragment key={item.id}>
            {/* 🖼️ KARTA: FULL-COVER CYBER-BRUTALISM EXPEDÍCIA */}
            <div
              id={`nexus-home-${item.id}`}
              onClick={handleCardAction}
              onMouseEnter={() => {
                if (typeof SoundFX !== "undefined" && SoundFX.hover) SoundFX.hover();
              }}
              className={`relative group border transition-all duration-500 cursor-pointer overflow-hidden flex select-none
                ${
                  isList
                    ? "flex-row items-center p-5 rounded-2xl justify-between min-h-[105px]"
                    : "flex-col justify-between p-6 sm:p-7 rounded-3xl min-h-[320px] sm:min-h-[350px]"
                } 
                bg-[#07090c] border-white/10 hover:border-white/40 hover:-translate-y-1.5 shadow-2xl`}
              style={{
                boxShadow: `0 10px 30px -10px ${dimTag.color}15`,
              }}
            >
              {/* 🌌 FULL-COVER OBRÁZKOVÉ POZADIE S CYBER GRADIENTOM (GRID MÓD) */}
              {!isList && cardImg && (
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <img
                    src={cardImg}
                    alt={String(item.name || item.id)}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="w-full h-full object-cover filter brightness-[0.35] contrast-125 group-hover:brightness-[0.45] group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  {/* Cyber-Vignette & Gradient na ochranu čitateľnosti textu */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/75 to-[#05070a]/40" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#05070a]" />
                </div>
              )}

              {/* 🏷️ VIZUÁLNA NÁLEPKA (Badge) */}
              <div
                className="absolute top-4 left-4 z-20 px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider shadow-2xl border border-white/20 transition-transform group-hover:scale-110"
                style={{ backgroundColor: dimTag.color, color: "#000" }}
                title={dimTag.full}
              >
                {dimTag.short}
              </div>

              {/* HORNÝ PANEL: IDENTIFIKÁCIA, NÁZOV A STATUS */}
              <div className={`relative z-10 w-full ${isList ? "flex items-center gap-4" : "mt-8"}`}>
                {/* LIST MÓD MINIATÚRA */}
                {isList && cardImg && (
                  <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black/80 hidden sm:block relative">
                    <img
                      src={cardImg}
                      alt={String(item.name || item.id)}
                      loading="lazy"
                      className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono text-white/40 font-black tracking-widest block uppercase truncate"
                      title={`Dimenzia ${uiSpace}`}
                    >
                      {item.id} // {uiSpace}
                    </span>

                    {/* STATUS SIGNÁLKA */}
                    <div
                      title={`Status ${isOnline ? "Online" : "Offline"}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 border border-white/10 backdrop-blur-md shrink-0 shadow-inner"
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          isOnline
                            ? "bg-[#39FF14] shadow-[0_0_8px_#39FF14] animate-pulse"
                            : "bg-red-500 shadow-[0_0_8px_#ef4444]"
                        }`}
                      />
                      <span
                        className={`text-[8px] font-black uppercase tracking-widest ${
                          isOnline ? "text-[#39FF14]" : "text-red-500"
                        }`}
                      >
                        {isOnline ? "ON" : "OFF"}
                      </span>
                    </div>
                  </div>

                  <h3
                    className="font-black uppercase italic tracking-tighter text-lg sm:text-xl md:text-2xl text-white drop-shadow-md truncate mt-1 group-hover:text-emerald-300 transition-colors"
                    title={`${item.name} | ${uiSpace}`}
                  >
                    {item.name}
                  </h3>
                </div>
              </div>

              {/* STREDNÝ PANEL: PLNÝ SÉMANTICKÝ TEXT CEZ KARTU */}
              <div className="relative z-10 my-4 flex-1">
                <p className={`text-[11px] leading-relaxed font-sans text-zinc-300/90 group-hover:text-white transition-colors ${isList ? "line-clamp-1" : "line-clamp-4"}`}>
                  {tooltipDesc}
                </p>
              </div>

              {/* SPODNÝ PANEL: ŠTÍTKY, TACHOMETER A ADRESA */}
              <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between gap-2 mt-auto">
                <div className="flex items-center gap-2">
                  <div
                    title="ÚROVEŇ / LEVEL OPERÁTORA"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-black/60 backdrop-blur-md shrink-0"
                    style={{
                      borderColor: `${tierData.color}50`,
                      backgroundColor: `${tierData.color}15`,
                    }}
                  >
                    <Shield size={10} style={{ color: tierData.color }} />
                    <span
                      className="text-[8px] font-black uppercase tracking-widest"
                      style={{ color: tierData.color }}
                    >
                      {tierData.level}
                    </span>
                  </div>

                  {isOnline && isEligibleForTacho && (
                    <ContentTachometer
                      dimensionId={item.id}
                      currentNodes={
                        typeof getActualOnlineNodesCount === "function"
                          ? getActualOnlineNodesCount(item.id)
                          : 0
                      }
                    />
                  )}
                </div>

                <div className="text-right truncate max-w-[50%]">
                  {item.type === "VIDEO" ? (
                    <span className="text-[8px] text-purple-400 font-mono tracking-widest inline-flex items-center gap-1">
                      VAULT <Terminal size={10} />
                    </span>
                  ) : (
                    <span
                      title={item.url}
                      className="text-[8px] font-mono text-white/40 tracking-widest lowercase truncate hover:text-white transition-colors"
                    >
                      {item.url}
                    </span>
                  )}
                </div>
              </div>

              {/* LASER LÍNIA ZOSPODU KARTY */}
              {isOnline && (
                <div
                  className="absolute bottom-0 left-0 w-full h-[2px] opacity-30 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    backgroundColor: dimTag.color,
                    boxShadow: `0 0 15px ${dimTag.color}`,
                  }}
                />
              )}
            </div>

            {/* 📢 AUTOMATICKÝ IN-FEED ADS BREAKER KAŽDÝCH 6 KARIET */}
            {(index + 1) % 6 === 0 && (
              <div className="col-span-full my-4 w-full animate-in fade-in duration-500">
                <ADS slotKey="GRID" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};