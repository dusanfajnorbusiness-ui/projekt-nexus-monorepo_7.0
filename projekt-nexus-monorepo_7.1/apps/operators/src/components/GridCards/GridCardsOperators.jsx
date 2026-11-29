/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (GRID CARDS OPERATORS V20.95)
// Súbor: @operators/components/GridCards/GridCardsOperators.jsx
// Status: 100% GROUNDED // SURGICAL ATOM // 1x1 FEED INJECTION
// ============================================================================

import React from "react";
import {
  User,
  Crown,
  FileText,
  ArrowUpCircle,
  ArrowDownCircle,
  Ban,
  Trash2,
} from "lucide-react";
import { SoundFX } from "@shared/utils/SoundEngine.js";
import {
  getOperatorTierFeed,
  getOperatorCardImage,
} from "@operators/data/GridCards/GridCardsOperators.js";

export const CORE_VERSION = "OP-GRID-CARDS V20.95";

export const GridCardsOperators = ({
  op,
  viewMode = "large",
  currentUser,
  userTier,
  canBan,
  canDeleteUser,
  tierRank = {},
  semanticColor,
  tColor,
  presence,
  isBanned,
  isQuestGuest,
  opName,
  activeMins,
  handlePromote,
  handleDemote,
  handleBan,
  handleDelete,
  TooltipHover,
  OperatorTrophies,
  OperatorTachometer,
}) => {
  // 1. Ak je entita detegovaná ako Quest hosť, jej tier je striktne QUEST
  const effectiveTier = isQuestGuest
    ? "QUEST"
    : String(op?.tier || "FREE")
        .toUpperCase()
        .trim();

  const myRank = tierRank[userTier] || 1;
  const opRank = isQuestGuest ? 0 : tierRank[effectiveTier] || 1;
  const isUntouchable = !canDeleteUser && myRank <= opRank;

  // 2. Feed obrázok z nového CDN registra pre správny tier (QUEST namiesto FREE)
  const tierFeedImg =
    typeof getOperatorTierFeed === "function"
      ? getOperatorTierFeed(effectiveTier)
      : null;

  // 3. Kánonický text Passu
  const passBadgeText = isQuestGuest ? "QUEST PASS" : `${effectiveTier} PASS`;

  // Otvorenie Dossier Profilu cez Globálny Signálny Most
  const handleOpenProfile = (e) => {
    e.stopPropagation();
    if (typeof SoundFX !== "undefined" && SoundFX?.click) SoundFX.click();
    window.dispatchEvent(
      new CustomEvent("nexus_open_profile", {
        detail: op,
      }),
    );
  };

  // ==========================================
  // ⚡ LIST VIEW REŽIM
  // ==========================================
  if (viewMode === "list") {
    return (
      <div
      className={`bg-[#0a0a0a] border ${isBanned ? "border-red-500/30" : "border-white/5"} rounded-[2rem] p-6 relative flex flex-col transition-all overflow-visible hover:z-30 group`}
      style={{
        borderTop: `2px solid ${effectiveColor}`,
      }}
    >
        <div className="flex items-center gap-4 flex-1 min-w-0 w-full relative z-10">
          <div className="relative shrink-0 group/tooltip hover:z-50">
            <div
              className={`w-10 h-10 rounded-full overflow-hidden border-2 flex items-center justify-center bg-black ${isBanned ? "border-red-500" : ""}`}
              style={!isBanned ? { borderColor: semanticColor } : {}}
            >
              {op.avatar ? (
                <img
                  src={op.avatar}
                  alt="Avatar"
                  className={`w-full h-full object-cover ${isBanned ? "grayscale opacity-50" : ""}`}
                />
              ) : (
                <User size={16} />
              )}
            </div>
            {!isBanned && (
              <div
                className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-[2px] border-[#0a0a0a] ${presence.ping ? "animate-pulse" : ""}`}
                style={{ backgroundColor: presence.color }}
              />
            )}
            <TooltipHover
              text={`Identita Avatara.\nStatus Siete: ${presence.label}`}
              dimColor={semanticColor}
              position="top"
              align="left"
            />
          </div>

          <div className="min-w-0 text-left">
            <h3
              className={`text-sm font-black uppercase tracking-widest truncate flex items-center gap-2 ${isBanned ? "text-red-500 line-through opacity-70" : "text-white"}`}
              style={!isBanned ? { color: semanticColor } : {}}
            >
              {opName}
              {(op.tier === "ARCHITECT" || op.tier === "MASTER") && (
                <div className="relative group/tooltip hover:z-50">
                  <Crown size={14} style={{ color: tColor }} />
                  <TooltipHover
                    text="Elitná Entita Siete"
                    dimColor={tColor}
                    position="top"
                    align="center"
                  />
                </div>
              )}
            </h3>
            <p className="text-[9px] text-white/40 font-mono truncate">
              {op.email || op.id}
            </p>
            <p className="text-[9px] font-mono truncate mt-0.5">
              {isQuestGuest ||
              String(op.email || op.id || "")
                .toLowerCase()
                .startsWith("quest") ? (
                <span className="text-amber-400/80 font-bold">
                  ⚠️ Neregistrovaný (Vstup:{" "}
                  {op.lastActive?.seconds
                    ? new Date(op.lastActive.seconds * 1000).toLocaleDateString(
                        "sk-SK",
                      )
                    : op.last_active
                      ? new Date(op.last_active).toLocaleDateString("sk-SK")
                      : "Dnes"}
                  )
                </span>
              ) : (
                <span className="text-cyan-400/80">
                  🗓️ Registrácia:{" "}
                  {op.createdAt?.seconds
                    ? new Date(op.createdAt.seconds * 1000).toLocaleDateString(
                        "sk-SK",
                      )
                    : op.created_at
                      ? new Date(op.created_at).toLocaleDateString("sk-SK")
                      : "Pôvodný Operátor"}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto shrink-0 justify-between sm:justify-end relative z-10">
          {/* 1x1 Feed Odznak pre prémiové tiery */}
          {tierFeedImg && !isBanned && (
            <div className="relative group/tooltip hover:z-50 shrink-0">
              <img
                src={tierFeedImg}
                alt={op.tier}
                className="w-7 h-7 rounded-lg border border-white/20 object-cover shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              />
              <TooltipHover
                text={`Oficiálny ${op.tier} Feed Odznak`}
                dimColor={tColor}
                position="top"
                align="center"
              />
            </div>
          )}

          {!isBanned && <OperatorTrophies op={op} />}
          {!isBanned && (
            <OperatorTachometer
              activeMinutes={activeMins}
              tierColor={semanticColor}
            />
          )}

          <div className="relative group/tooltip hover:z-50">
            <span
              className={`inline-block text-[9px] font-black uppercase tracking-[3px] px-3 py-1.5 rounded border text-center min-w-[100px] ${isBanned ? "text-red-500 border-red-500/50 bg-red-500/10" : ""}`}
              style={
                !isBanned
                  ? {
                      color: tColor,
                      borderColor: tColor,
                      backgroundColor: `${tColor}10`,
                    }
                  : {}
              }
            >
              {op.tier || "FREE"}
            </span>
            <TooltipHover
              text={`Úroveň Autorizácie: ${op.tier || "FREE"} TIER`}
              dimColor={tColor}
              position="top"
              align="center"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="relative group/tooltip hover:z-50">
              <button
                onClick={handleOpenProfile}
                className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 rounded-lg transition-colors"
              >
                <FileText size={14} />
              </button>
              <TooltipHover
                text="Otvoriť Sémantický Dossier (Profil)"
                dimColor="#ffffff"
                align="right"
              />
            </div>

            {canBan && op.id !== currentUser?.email && !isUntouchable && (
              <>
                <div className="w-px h-6 bg-white/10 mx-1 hidden sm:block"></div>
                <div className="relative group/tooltip hover:z-50">
                  <button
                    onClick={() => handlePromote(op)}
                    disabled={isBanned}
                    className="p-2 bg-black/40 hover:bg-[#39FF14]/10 text-white/30 hover:text-[#39FF14] border border-white/5 hover:border-[#39FF14]/30 disabled:opacity-20 rounded-lg transition-colors"
                  >
                    <ArrowUpCircle size={14} />
                  </button>
                  <TooltipHover
                    text="Povýšiť Operátora"
                    dimColor="#39FF14"
                    align="right"
                  />
                </div>
                <div className="relative group/tooltip hover:z-50">
                  <button
                    onClick={() => handleDemote(op)}
                    disabled={isBanned}
                    className="p-2 bg-black/40 hover:bg-yellow-500/10 text-white/30 hover:text-yellow-500 border border-white/5 hover:border-yellow-500/30 disabled:opacity-20 rounded-lg transition-colors"
                  >
                    <ArrowDownCircle size={14} />
                  </button>
                  <TooltipHover
                    text="Znížiť TIER"
                    dimColor="#eab308"
                    align="right"
                  />
                </div>
                <div className="relative group/tooltip hover:z-50">
                  <button
                    onClick={() => handleBan(op)}
                    className={`p-2 bg-black/40 hover:bg-[#FF003C]/10 rounded-lg transition-colors ${isBanned ? "text-[#FF003C] bg-[#FF003C]/10 border border-[#FF003C]/30" : "border border-white/5 hover:border-[#FF003C]/30 text-white/30 hover:text-[#FF003C]"}`}
                  >
                    <Ban size={14} />
                  </button>
                  <TooltipHover
                    text={isBanned ? "Obnoviť (UNBAN)" : "Blokovať (BAN)"}
                    dimColor="#FF003C"
                    align="right"
                  />
                </div>
                {canDeleteUser && (
                  <div className="relative group/tooltip hover:z-50">
                    <button
                      onClick={() => handleDelete(op)}
                      className="p-2 bg-black/40 hover:bg-red-600/10 text-white/30 hover:text-red-600 border border-white/5 hover:border-red-600/30 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                    <TooltipHover
                      text="Trvalo Vymazať Entitu"
                      dimColor="#dc2626"
                      align="right"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 🎴 GRID VIEW REŽIM (Large / Small)
  // ==========================================

  // Pre Quest hosťa NIKDY nepripustiť Cyan (#00FFFF) – striktne dymová sivá #6B7280

  const effectiveColor = isBanned
    ? "#ef4444"
    : isQuestGuest
      ? "#6B7280"
      : semanticColor || tColor || "#00FFFF";

  const effectiveBadgeColor = isBanned
    ? "#ef4444"
    : isQuestGuest
      ? "#6B7280"
      : tColor || "#00FFFF";

  // 1 UNIFIKOVANÝ FORMÁT PRE VŠETKY KARTY (16x9 Banner z CDN)
  const unifiedBannerImg = getOperatorTierFeed(effectiveTier);

  return (
    <div
      className={`bg-[#0a0a0a] border ${isBanned ? "border-red-500/30" : "border-white/5"} rounded-[2rem] p-6 relative flex flex-col transition-all overflow-visible hover:z-30 group`}
      style={{
        borderTop: `2px solid ${effectiveColor}`,
      }}
    >
      <div className="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none">
        <div
          className="absolute -right-10 -top-10 w-32 h-32 blur-[50px] rounded-full opacity-5 pointer-events-none"
          style={{ backgroundColor: effectiveColor }}
        />
      </div>

      {(effectiveTier === "ARCHITECT" || effectiveTier === "MASTER") && (
        <div className="absolute top-4 right-4 opacity-50 relative group/tooltip hover:z-50">
          <Crown size={20} style={{ color: effectiveBadgeColor }} />
          <TooltipHover text="Elitný Člen Siete" dimColor={effectiveBadgeColor} align="right" />
        </div>
      )}

      {/* Horná časť s Avatarom a Identitou */}
      <div className="flex items-center gap-4 mb-4 relative z-10 text-left">
        <div className="relative shrink-0 group/tooltip hover:z-50">
          <div
            className={`w-12 h-12 rounded-full overflow-hidden border-2 flex items-center justify-center bg-black ${isBanned ? "border-red-500" : ""}`}
            style={!isBanned ? { borderColor: effectiveColor } : {}}
          >
            {op.avatar ? (
              <img
                src={op.avatar}
                className={`w-full h-full object-cover ${isBanned ? "grayscale opacity-50" : ""}`}
                alt="Avatar"
              />
            ) : (
              <User size={20} />
            )}
          </div>
          {!isBanned && (
            <div
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-[3px] border-[#0a0a0a] ${presence.ping ? "animate-pulse" : ""}`}
              style={{
                backgroundColor: isQuestGuest ? "#6B7280" : presence.color,
              }}
            />
          )}
          <TooltipHover
            text={`Status Siete: ${presence.label}`}
            dimColor={isQuestGuest ? "#6B7280" : presence.color}
            align="left"
          />
        </div>
        <div className="min-w-0">
          <h3
            className={`text-sm font-black uppercase tracking-widest truncate ${isBanned ? "text-red-500 line-through opacity-70" : "text-white"}`}
            style={!isBanned ? { color: effectiveColor } : {}}
          >
            {opName}
          </h3>
          <p className="text-[9px] text-white/40 font-mono truncate">
            {op.email || op.id}
          </p>
          <p className="text-[9px] font-mono truncate mt-0.5">
            {isQuestGuest ||
            String(op.email || op.id || "")
              .toLowerCase()
              .startsWith("quest") ? (
              <span className="text-amber-400/80 font-bold">
                ⚠️ Neregistrovaný (Vstup:{" "}
                {op.lastActive?.seconds
                  ? new Date(op.lastActive.seconds * 1000).toLocaleDateString(
                      "sk-SK",
                    )
                  : op.last_active
                    ? new Date(op.last_active).toLocaleDateString("sk-SK")
                    : "Dnes"}
                )
              </span>
            ) : (
              <span className="text-cyan-400/80">
                🗓️ Registrácia:{" "}
                {op.createdAt?.seconds
                  ? new Date(op.createdAt.seconds * 1000).toLocaleDateString(
                      "sk-SK",
                    )
                  : op.created_at
                    ? new Date(op.created_at).toLocaleDateString("sk-SK")
                    : "Pôvodný Operátor"}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* ⚡ JEDNOTNÝ BANNER PRE VŠETKÝCH 8 TIER-OV (16x9 POMER, STRIKTNE ROVNAKÝ PRE KAŽDÚ KARTU) */}
      {!isBanned && unifiedBannerImg && (
        <div className="mb-4 relative z-10 w-full overflow-hidden rounded-xl border border-white/10 aspect-video group/tooltip bg-black/40">
          <img
            src={unifiedBannerImg}
            alt={effectiveTier}
            className="w-full h-full object-cover object-center filter brightness-90 group-hover:brightness-100 transition-all duration-300"
            loading="lazy"
          />
          <div
            className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded bg-black/80 backdrop-blur-md border text-[8px] font-mono font-black uppercase tracking-widest"
            style={{
              color: effectiveColor,
              borderColor: `${effectiveColor}40`,
            }}
          >
            {effectiveTier} PASS
          </div>
        </div>
      )}

      {/* Tier Badge & Tachometer */}
      <div className="mb-6 relative z-10 text-left flex items-center justify-between">
        <div className="relative group/tooltip hover:z-50">
          <span
            className={`inline-block text-[9px] font-black uppercase tracking-[3px] px-3 py-1 rounded border ${isBanned ? "text-red-500 border-red-500/50 bg-red-500/10" : ""}`}
            style={
              !isBanned
                ? {
                    color: effectiveBadgeColor,
                    borderColor: effectiveBadgeColor,
                    backgroundColor: `${effectiveBadgeColor}15`,
                  }
                : {}
            }
          >
            {effectiveTier} TIER
          </span>
          <TooltipHover 
            text={`Úroveň oprávnení: ${effectiveTier}`} 
            dimColor={effectiveBadgeColor} 
            align="left" 
          />
        </div>
        {!isBanned && (
          <OperatorTachometer
            activeMinutes={activeMins}
            tierColor={effectiveColor}
          />
        )}
      </div>

      {!isBanned && (
        <div className="mb-6 relative z-10">
          <OperatorTrophies op={op} />
        </div>
      )}

      {/* Akčná pätička */}
      <div className="mt-auto relative z-10 flex flex-col gap-2">
        <div className="flex gap-2 relative group/tooltip hover:z-50">
          <button
            onClick={handleOpenProfile}
            className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase text-white/70 hover:text-white flex items-center justify-center gap-2 transition-colors border border-white/5"
          >
            <FileText size={14} /> Dossier
          </button>
          <TooltipHover
            text="Otvoriť kompletný záznam o entite"
            dimColor="#ffffff"
            align="center"
          />
        </div>

        {canBan && op.id !== currentUser?.email && !isUntouchable && (
          <div className="flex gap-2 mt-2 pt-4 border-t border-white/5">
            <div className="flex-1 relative group/tooltip hover:z-50">
              <button
                onClick={() => handlePromote(op)}
                disabled={isBanned}
                className="w-full py-2 bg-black/40 text-white/30 hover:text-[#39FF14] hover:bg-[#39FF14]/10 hover:border-[#39FF14]/50 border border-white/5 rounded-lg flex justify-center transition-colors"
              >
                <ArrowUpCircle size={14} />
              </button>
              <TooltipHover text="Povýšiť" dimColor="#39FF14" align="center" />
            </div>
            <div className="flex-1 relative group/tooltip hover:z-50">
              <button
                onClick={() => handleDemote(op)}
                disabled={isBanned}
                className="w-full py-2 bg-black/40 text-white/30 hover:text-yellow-500 hover:bg-yellow-500/10 hover:border-yellow-500/50 border border-white/5 rounded-lg flex justify-center transition-colors"
              >
                <ArrowDownCircle size={14} />
              </button>
              <TooltipHover
                text="Degradovať"
                dimColor="#eab308"
                align="center"
              />
            </div>
            <div className="flex-1 relative group/tooltip hover:z-50">
              <button
                onClick={() => handleBan(op)}
                className={`w-full py-2 bg-black/40 text-white/30 hover:text-[#FF003C] hover:bg-[#FF003C]/10 hover:border-[#FF003C]/50 border border-white/5 rounded-lg flex justify-center transition-colors ${isBanned ? "text-[#FF003C] bg-[#FF003C]/10 border-[#FF003C]/30" : ""}`}
              >
                <Ban size={14} />
              </button>
              <TooltipHover
                text={isBanned ? "UNBAN" : "BAN"}
                dimColor="#FF003C"
                align="center"
              />
            </div>
            {canDeleteUser && (
              <div className="flex-1 relative group/tooltip hover:z-50">
                <button
                  onClick={() => handleDelete(op)}
                  className="w-full py-2 bg-black/40 text-white/30 hover:text-red-600 hover:bg-red-600/10 hover:border-red-600/50 border border-white/5 rounded-lg flex justify-center transition-colors"
                >
                  <Trash2 size={14} />
                </button>
                <TooltipHover
                  text="Vymazať z DB"
                  dimColor="#dc2626"
                  align="right"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
