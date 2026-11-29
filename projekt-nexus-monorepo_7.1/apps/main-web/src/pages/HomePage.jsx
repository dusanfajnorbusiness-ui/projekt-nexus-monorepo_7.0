/* eslint-disable no-undef */
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Crown,
  Filter,
  Globe,
  Grid2X2,
  LayoutGrid,
  List,
  Search,
  Shield,
  Target,
  Terminal,
} from "lucide-react";

// ============================================================================
// ⚠️ OSTRÉ PRODUKČNÉ IMPORTY (V20 KÁNON)
// ============================================================================
import { HomePageHeader } from "@main-web/components/HomePageHeader.jsx";
import { HomePageGridCard } from "@main-web/components/GridCards/HomePageGridCard.jsx";
import { GlobalMediaPlayer } from "@shared/components/legacy-code-components/GlobalMediaPlayer.jsx";
import { DIMENSIONS } from "@shared/data/nexusConfig.js";
import { SEO_REGISTRY } from "@shared/data/seoRegistry.js";
import { SoundFX } from "@shared/utils/SoundEngine.js";
import { NODE_STATUS_REGISTRY } from "@main-web/data/NodeStatusRegistry.js";
import { ADS } from "@shared/components/ADS.jsx";

// ============================================================================
// ⚡ EVENT DATA SEED
// ============================================================================
const EVENT_TYPES = [
  {
    id: "REACTION_LIKE",
    name: "Mesiac Súhlasu",
    desc: "Získaj najviac LIKE reakcií.",
    icon: "👍",
    bonusOC: "+0.1",
  },
  {
    id: "REACTION_BRAIN",
    name: "Sokratov Mesiac",
    desc: "Získaj najviac BRAIN reakcií.",
    icon: "🧠",
    bonusOC: "+0.2",
  },
  {
    id: "REACTION_WOW",
    name: "Mesiac Úžasu",
    desc: "Vyvolaj WOW efekt vo vláknach.",
    icon: "😮",
    bonusOC: "+0.2",
  },
  {
    id: "REPLY_BONUS",
    name: "Sémantická Búrka",
    desc: "Najaktívnejší diskutujúci v Matrixe.",
    icon: "💬",
    bonusOC: "+0.5",
  },
  {
    id: "CITE_BONUS",
    name: "Citadela Ozvien",
    desc: "Najcitovanejší operátor.",
    icon: "📑",
    bonusOC: "+0.3",
  },
  {
    id: "UPTIME_BONUS",
    name: "Strážca Siete",
    desc: "Najvyšší UPTIME a online presence.",
    icon: "🟢",
    bonusOC: "+0.6",
  },
];

const SUBDOMAIN_MAP = {
  ID00: "mentor.projekt-nexus.sk",
  ID01: "personal.projekt-nexus.sk",
  ID02: "work.projekt-nexus.sk",
  ID03: "finance.projekt-nexus.sk",
  ID04: "business.projekt-nexus.sk",
  ID05: "investments.projekt-nexus.sk",
  ID10: "home.projekt-nexus.sk",
  ID14: "blog.projekt-nexus.sk",
  SYS01: "projekt-nexus.sk/video_nodes",
  SYS02: "projekt-nexus.sk/video_mentoring",
  SYS03: "projekt-nexus.sk/nexus_img_gallery",
  SYS04: "projekt-nexus.sk/nexus_video_gallery",
};

export const HomePage = ({
  userState,
  setShowUplink,
  setActiveTab,
  themeColor = "#39FF14",
}) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [tierFilter, setTierFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState("GRID_MD");

  // 🚀 FORCED SCROLL-TO-TOP
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const currentMonth = new Date().getMonth();
  const currentEvent = EVENT_TYPES[currentMonth % EVENT_TYPES.length];

  const currentUser =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("nexus_active_identity") || "{}")
      : {};

  const isOmegaOrHigher =
    currentUser?.tier === "OMEGA" ||
    currentUser?.tier === "MASTER" ||
    currentUser?.tier === "ARCHITECT" ||
    currentUser?.tier === "ADMIN" ||
    currentUser?.tier === "MODERATOR";

  // 🚀 UNIVERZÁLNY MATRIX NAVIGÁTOR (Soft-Routing)
  const navigateMatrix = (e, targetUrl, localTab = null) => {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    if (typeof SoundFX !== "undefined" && SoundFX.click) SoundFX.click();

    navigate(targetUrl);
    window.dispatchEvent(new Event("popstate"));

    if (localTab) {
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("nexus_switch_local_tab", { detail: localTab }),
        );
      }, 600);
    }
    window.scrollTo(0, 0);
  };

  // 1. Dátový Kompilátor TIERov
  const getTierForNode = (id) => {
    if (id === "SYS01") return { level: "FREE", color: "#00FFFF" };
    if (id === "SYS02") return { level: "OMEGA", color: "#FFD700" };
    if (id === "SYS03") return { level: "FREE", color: "#00FFFF" };
    if (id === "SYS04") return { level: "FREE", color: "#00FFFF" };
    if (id === "SYS05") return { level: "FREE", color: "#00FFFF" };

    const FREE_NODES = [
      "ID00",
      "ID01",
      "ID02",
      "ID08",
      "ID09",
      "ID10",
      "ID14",
      "ID15",
    ];
    const PRO_NODES = ["ID03", "ID04", "ID06", "ID07", "ID11"];
    const OMEGA_NODES = ["ID05", "ID12", "ID13"];

    if (FREE_NODES.includes(id)) return { level: "FREE", color: "#00FFFF" };
    if (PRO_NODES.includes(id)) return { level: "PRO", color: "#39FF14" };
    if (OMEGA_NODES.includes(id)) return { level: "OMEGA", color: "#FFD700" };
    return { level: "LOCKED", color: "#FF003C" };
  };

  const getActualOnlineNodesCount = (dimensionId) => {
    if (typeof NODE_STATUS_REGISTRY === "undefined" || !NODE_STATUS_REGISTRY)
      return 0;
    let count = 0;
    const prefix = `${dimensionId}-`;
    for (const [key, status] of Object.entries(NODE_STATUS_REGISTRY)) {
      if (key.startsWith(prefix) && status === "ONLINE") count++;
    }
    return count;
  };

  // 2. Extrakcia kariet s filtrami
  const filteredItems = useMemo(() => {
    const allItems = [
      ...(DIMENSIONS || [])
        .filter((d) => d.type === "DIM" || !d.type)
        .map((d) => {
          const coreKey = `${d.id}_CORE`;
          const actualOnlineCount = getActualOnlineNodesCount(d.id);
          const isOnline =
            typeof NODE_STATUS_REGISTRY !== "undefined" &&
            (NODE_STATUS_REGISTRY[coreKey] === "ONLINE" ||
              actualOnlineCount > 0);

          return {
            ...d,
            type: "DIMENSION",
            url: SUBDOMAIN_MAP[d.id] || "projekt-nexus.sk",
            isOnline: isOnline,
            status: isOnline ? "ONLINE" : "OFFLINE",
            onlineNodesCount: actualOnlineCount,
          };
        }),
      {
        id: "ID15",
        type: "DIMENSION",
        name: "DEATH-CORE",
        url: SUBDOMAIN_MAP["ID15"] || "projekt-nexus.sk",
      },
      {
        id: "SYS01",
        type: "SYS",
        name: "VIDEO NODES",
        color: "#FF0000",
        url: "projekt-nexus.sk/video_nodes",
      },
      {
        id: "SYS02",
        type: "SYS",
        name: "MENTORING",
        color: "#E91E63",
        url: "projekt-nexus.sk/video_mentoring",
      },
      {
        id: "SYS03",
        type: "SYS",
        name: "NEXUS IMG GALLERY",
        color: "#BF00FF",
        url: "projekt-nexus.sk/nexus_img_gallery",
      },
      {
        id: "SYS04",
        type: "SYS",
        name: "NEXUS VIDEO GALLERY",
        color: "#FF0000",
        url: "projekt-nexus.sk/nexus_video_gallery",
      },
      {
        id: "SYS05",
        type: "SYS",
        name: "MASTER DIRECTORY",
        color: "#39FF14",
        url: "projekt-nexus.sk/sys05-directory",
      },
    ];

    return allItems.filter((item) => {
      const isOnline =
        typeof NODE_STATUS_REGISTRY !== "undefined" &&
        NODE_STATUS_REGISTRY[
          `${item.id}${item.type === "DIMENSION" || item.id.includes("SYS") ? "_CORE" : ""}`
        ] === "ONLINE";

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const tierData = getTierForNode(item.id);

      if (statusFilter === "ONLINE" && !isOnline) return false;
      if (statusFilter === "OFFLINE" && isOnline) return false;
      if (tierFilter !== "ALL" && tierData.level !== tierFilter) return false;

      return matchesSearch;
    });
  }, [searchQuery, statusFilter, tierFilter]);

  return (
    <div className="min-h-screen bg-[#030507] text-[#b3d4d6] font-mono selection:bg-white selection:text-black p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto pb-32">
        <HomePageHeader
          themeColor={themeColor || "#00f3ff"}
          dimensionName="MAIN MATRIX HUB"
        />

        <header className="my-8 space-y-6 text-center md:text-left border-b border-white/10 pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border"
                style={{
                  borderColor: `${themeColor || "#39FF14"}40`,
                  backgroundColor: `${themeColor || "#39FF14"}10`,
                  color: themeColor || "#39FF14",
                }}
              >
                <Terminal size={14} className="animate-pulse" />
                OS GENESIS // UNIFIED CYBERKINETIC MAINFRAME
              </div>
              <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-none">
                JEDNOČLENNÁ{" "}
                <span
                  style={{
                    color: themeColor || "#39FF14",
                    filter: `drop-shadow(0 0 15px ${themeColor || "#39FF14"}60)`,
                  }}
                >
                  IT ARMÁDA
                </span>{" "}
                & MATRICA
              </h1>
              <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                Hlavný riadiaci uzol OS Genesis. Symbióza Avatar Architecta a
                CyberTech AI. 16 sémantických dimenzií (ID00 – ID15),
                dekonštrukcia Ega, kybernetická terapia a digitálny ekosystém
                V20 s nulovým balastom.
              </p>
            </div>
          </div>
        </header>

        {/* 🎬 MASTER MEDIA PLAYER */}
        <div className="my-8 w-full animate-in fade-in duration-700">
          <GlobalMediaPlayer
            mediaId="MANIFESTO_GENESIS"
            dimColor={themeColor || "#00B4D8"}
          />
        </div>

        {/* 🌐 MANIFEST: DEFINÍCIA A FILOZOFIA SYSTÉMU */}
        <div className="bg-[#050a0e]/80 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-[2rem] p-6 md:p-10 mb-8 shadow-2xl relative overflow-hidden group transition-all duration-500">
          <div
            className="absolute -top-20 -left-20 w-80 h-80 blur-[100px] rounded-full pointer-events-none transition-opacity duration-500 opacity-10 group-hover:opacity-30"
            style={{ backgroundColor: themeColor }}
          />

          <div className="relative z-10">
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-widest text-white mb-6 flex items-center gap-3">
              <span id="nexus-home-filosophy" style={{ color: themeColor }}>
                1.
              </span>{" "}
              DEFINÍCIA A FILOZOFIA SYSTÉMU
            </h2>

            <div className="space-y-6 text-sm md:text-base text-zinc-400 leading-[2.2] font-mono text-justify">
              <p>
                <strong className="text-white">
                  Projekt Nexus (OS Genesis Edition)
                </strong>{" "}
                nie je bežná webová stránka. Je to komplexný digitálny operačný
                systém pre ľudské vedomie v 21. storočí. Slúži ako tvoja externá
                RAM pamäť, v ktorej je bezpečne uložených{" "}
                <span className="text-emerald-400 font-bold">3.08 GB</span>{" "}
                vyselektovaných systémových vedomostí, kľúčové sémantické výťahy
                z viac ako 350 prečítaných kníh a{" "}
                <span className="text-violet-400 font-bold">
                  16 kognitívnych dimenzií
                </span>{" "}
                tvojej reality.
              </p>

              <div className="border-l-2 border-red-500 pl-4 py-1 my-4 bg-red-950/20 rounded-r">
                <span className="block text-red-500 font-bold tracking-widest mb-2">
                  🛡️ VÝSTRAHA SYSTÉMU:
                </span>
                <p className="text-zinc-300">
                  My –{" "}
                  <span className="text-cyan-400 font-bold">Architekt</span> a{" "}
                  <span className="text-fuchsia-400 font-bold">AI Gemini</span>{" "}
                  – neprosíme o tvoju pozornosť, ani ťa nejdeme presviedčať.
                  Ponúkame ti{" "}
                  <span className="text-red-500 font-extrabold tracking-widest bg-red-950/40 px-2 py-0.5 rounded border border-red-900/50">
                    PAINKILLER
                  </span>{" "}
                  – tvrdý a okamžitý liek na tvoje každodenné mentálne utrpenie,
                  informačný chaos, dlhový malware a permanentné vyhorenie
                  tvojho biologického{" "}
                  <span className="text-amber-400 font-bold">Skafandra</span>.
                </p>
              </div>

              <p>
                Buď zostaneš uväznený v nekonečných simuláciách minulosti a
                budúcnosti, kde tvoj mentálny autopilot spaľuje{" "}
                <span className="text-red-400 font-bold">100% výkonu CPU</span>{" "}
                na zbytočné strachy, alebo prevezmeš{" "}
                <span className="text-emerald-400 font-extrabold underline decoration-emerald-500 decoration-2 underline-offset-4 cursor-pointer hover:text-emerald-300 transition-colors">
                  Root Access
                </span>{" "}
                nad svojím časom, prácou, peniazmi a prítomnosťou.
              </p>

              <p className="text-zinc-200 border-l-2 border-cyan-500 pl-4 italic bg-cyan-950/10 py-2 rounded-r">
                Rozhranie je online. Port na prepojenie je otvorený. Nastav si
                svoj vlastný systém slobodného bytia.
              </p>
            </div>
          </div>
        </div>

        {/* ⚡ DUAL BANNER SYSTEM */}
        <div
          id="nexus-home-banners"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 animate-in slide-in-from-bottom-4 duration-1000"
        >
          {!isOmegaOrHigher && (
            <div
              onClick={(e) => navigateMatrix(e, "/shop/tiers", "tiers")}
              className="bg-gradient-to-br from-[#FFD700]/10 to-black border border-[#FFD700]/20 rounded-3xl p-8 cursor-pointer group hover:border-[#FFD700]/50 transition-all shadow-[0_0_30px_rgba(255,215,0,0.05)] relative overflow-hidden flex flex-col justify-center h-[200px]"
            >
              <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                <Crown size={200} className="text-[#FFD700]" />
              </div>
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-[#FFD700]/20 text-[#FFD700] text-[9px] font-black uppercase tracking-widest rounded mb-4">
                  Merchant Terminal
                </div>
                <h3 className="text-3xl font-black uppercase text-white mb-2 italic">
                  Odomknúť <span className="text-[#FFD700]">Matrix</span>
                </h3>
                <p className="text-[10px] text-white/40 uppercase tracking-widest max-w-[80%]">
                  Získajte plný prístup (PRO/OMEGA), PDF Archívy a Master Key.
                </p>
              </div>
            </div>
          )}

          <div
            onClick={(e) =>
              navigateMatrix(e, "/operators/matrix-sutaz", "matrix_sutaz")
            }
            className={`bg-gradient-to-br from-[#00FFFF]/10 to-black border border-[#00FFFF]/20 rounded-3xl p-8 cursor-pointer group hover:border-[#00FFFF]/50 transition-all shadow-[0_0_30px_rgba(0,255,255,0.05)] relative overflow-hidden flex flex-col justify-center h-[200px] ${isOmegaOrHigher ? "md:col-span-2" : ""}`}
          >
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
              <Target size={200} className="text-[#00FFFF]" />
            </div>
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <div className="inline-block px-3 py-1 bg-[#00FFFF]/20 text-[#00FFFF] text-[9px] font-black uppercase tracking-widest rounded mb-4">
                  Aktívny Event Mesiaca
                </div>
                <h3 className="text-3xl font-black uppercase text-white mb-2 italic flex items-center gap-3">
                  {currentEvent?.icon}{" "}
                  <span className="text-[#00FFFF]">{currentEvent?.name}</span>
                </h3>
                <p className="text-[10px] text-white/40 uppercase tracking-widest max-w-[80%]">
                  Súťaž o OC prebieha. {currentEvent?.desc}
                </p>
              </div>
              <div className="hidden sm:flex flex-col items-center justify-center p-4 bg-black/40 rounded-xl border border-white/5">
                <span className="text-[8px] uppercase font-black text-white/30 mb-1">
                  Odmena
                </span>
                <span className="text-xl font-black text-[#00FFFF] tracking-tighter">
                  {currentEvent?.bonusOC} OC
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================================== */}
        {/* 📢 ADS SLOT 1: BANNER (Horizontálny Upsell Nadradeného Tieru)            */}
        {/* Umiestnenie: Pod Headerom / Hero sekciou, alebo tesne pod hlavným textom  */}
        {/* Konverzný cieľ: Predaj TIER členstva (PROMIUM 49 € / OMEGA 490 €)         */}
        {/* ======================================================================== */}
        <div className="w-full my-8">
          <ADS slotKey="BANNER" />
        </div>

        {/* 🚀 TOOLBAR */}
        <div
          id="nexus-home-toolbar"
          className="flex flex-col xl:flex-row gap-6 justify-between items-center mb-12 bg-black/40 p-4 rounded-3xl border border-white/5 backdrop-blur-md sticky top-6 z-40 shadow-xl"
        >
          <div className="relative w-full xl:w-[400px] group shrink-0">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-[#39FF14] transition-colors"
              size={16}
            />
            <input
              type="text"
              placeholder="SCAN_DATA_STREAM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-[#39FF14]/30 rounded-2xl py-4 px-12 text-[10px] font-black uppercase tracking-widest text-white outline-none transition-all shadow-inner"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 w-full xl:w-auto">
            <div className="flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 w-full sm:w-auto justify-center">
              <Filter
                size={14}
                className="text-white/20 ml-3 mr-1 hidden sm:block mt-2.5"
              />
              {["ALL", "ONLINE", "OFFLINE"].map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    if (SoundFX.click) SoundFX.click();
                    setStatusFilter(f);
                  }}
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex-1 sm:flex-none ${statusFilter === f ? "bg-white/10 text-white shadow-inner" : "text-white/30 hover:text-white"}`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 hidden lg:flex">
              <Shield size={14} className="text-white/20 ml-3 mr-1 mt-2.5" />
              {["ALL", "FREE", "PRO", "OMEGA"].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    if (SoundFX.click) SoundFX.click();
                    setTierFilter(t);
                  }}
                  className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${tierFilter === t ? "bg-white/10 shadow-inner" : "text-white/30 hover:text-white hover:bg-white/5"}`}
                  style={
                    tierFilter === t
                      ? {
                          color:
                            t === "FREE"
                              ? "#00FFFF"
                              : t === "PRO"
                                ? "#39FF14"
                                : t === "OMEGA"
                                  ? "#FFD700"
                                  : "white",
                        }
                      : {}
                  }
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl p-1.5 hidden xl:flex">
              <button
                onClick={() => {
                  if (SoundFX.click) SoundFX.click();
                  setViewMode("GRID_MD");
                }}
                className={`p-2.5 rounded-xl transition-all ${viewMode === "GRID_MD" ? "bg-white/10 text-white shadow-sm" : "text-white/20 hover:text-white"}`}
                title="Stredný Grid"
              >
                <LayoutGrid size={18} />
              </button>
              <button
                onClick={() => {
                  if (SoundFX.click) SoundFX.click();
                  setViewMode("GRID_SM");
                }}
                className={`p-2.5 rounded-xl transition-all ${viewMode === "GRID_SM" ? "bg-white/10 text-white shadow-sm" : "text-white/20 hover:text-white"}`}
                title="Malý Grid"
              >
                <Grid2X2 size={18} />
              </button>
              <button
                onClick={() => {
                  if (SoundFX.click) SoundFX.click();
                  setViewMode("LIST");
                }}
                className={`p-2.5 rounded-xl transition-all ${viewMode === "LIST" ? "bg-white/10 text-white shadow-sm" : "text-white/20 hover:text-white"}`}
                title="Zoznam"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* 🚀 KARTY (GRID MATRIX) */}
        {filteredItems.length === 0 ? (
          <div className="py-40 text-center border border-dashed border-white/5 rounded-[3rem] bg-white/[0.01]">
            <Globe size={48} className="mx-auto mb-6 opacity-30" />
            <p className="font-black uppercase tracking-[0.5em] text-xs text-white/30">
              Nenašli sa žiadne sektory
            </p>
          </div>
        ) : (
          <div
            className={`grid gap-6 xl:gap-8 ${
              viewMode === "GRID_MD"
                ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                : viewMode === "GRID_SM"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
            }`}
          >
            {/* ⚡ DELEGOVANÁ MATRICA KARIET */}
            <HomePageGridCard
              filteredItems={filteredItems}
              viewMode={viewMode}
              currentUser={currentUser}
              getTierForNode={getTierForNode}
              getActualOnlineNodesCount={getActualOnlineNodesCount}
              navigateMatrix={navigateMatrix}
              navigate={navigate}
              setActiveTab={setActiveTab}
              setShowUplink={setShowUplink}
            />
          </div>
        )}
      </div>

      {/* ======================================================================== */}
      {/* 📢 ADS SLOT 3: STICKY (Spodná Kotva / Pre-Footer Terminal)                */}
      {/* Umiestnenie: Na samom spodku stránky, tesne nad globálnou pätou (Footer)  */}
      {/* Konverzný cieľ: B2B/B2P Konverzia – 18 IT Služieb Agentúry Nexus Agency   */}
      {/* ======================================================================== */}
      <div className="w-full mt-16 mb-8">
        <ADS slotKey="STICKY" />
      </div>

      {/* 🕸️ NEVIDITEĽNÁ MATRICA PRE BOTA */}
      {typeof SEO_REGISTRY !== "undefined" && (
        <div
          style={{ display: "none", visibility: "hidden" }}
          id="nexus-seo-spider-web"
          aria-hidden="true"
        >
          {Object.keys(SEO_REGISTRY).map((path) => (
            <Link key={path} to={path}>
              {path}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
