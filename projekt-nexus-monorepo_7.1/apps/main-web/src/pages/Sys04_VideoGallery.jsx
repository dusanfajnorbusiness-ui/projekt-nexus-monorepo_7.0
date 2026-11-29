import { SoundFX } from "@shared/utils/SoundEngine.js";
import {
  Activity,
  ArrowLeft,
  Clock,
  Film,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ADS } from "@shared/components/ADS.jsx";

const CORE_VERSION = "SYS04-VIDEO_GALLERY V20.0-STANDBY";
const DIM_COLOR = "#FF0000";
const STANDBY_IMAGE =
  "https://ljyvsolsgliephsfkfgx.supabase.co/storage/v1/object/public/shop/images/sys01-05_modulMaster/16x9_desktop/SYS04_NEXUS-VIDEO-GALLERY-16x9.jpg";

export const Sys04_VideoGallery = ({
  onThemeChange,
  setThemeColor,
  setActiveTab,
}) => {
  const navigate = useNavigate();

  // 🎯 Kánonická aktivácia červeného motívu (#FF0000) a tabu sys04
  useEffect(() => {
    if (typeof setActiveTab === "function") {
      setActiveTab("sys04");
    }
    const triggerTheme = onThemeChange || setThemeColor;
    if (typeof triggerTheme === "function") {
      triggerTheme(DIM_COLOR);
    }
  }, [onThemeChange, setThemeColor, setActiveTab]);

  const handleBackHome = () => {
    if (SoundFX && typeof SoundFX.click === "function") SoundFX.click();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#030507] text-white font-mono relative selection:bg-[#FF0000] selection:text-white">
      {/* 🌌 AMBIENT GLOW */}
      <div
        className="fixed top-0 left-0 w-full h-[500px] pointer-events-none z-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(circle at top center, ${DIM_COLOR}, transparent 80%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-8 pt-20 pb-32">
        {/* ========================================================================= */}
        {/* 📂 HLAVNÁ STRÁNKA (HEADER KÁNON V20) */}
        {/* ========================================================================= */}
        <header className="mb-16 border-b border-[#FF0000]/20 pb-8 animate-in fade-in slide-in-from-top-8 duration-700">
          <div className="flex items-center gap-3 mb-4">
            <Film size={24} color={DIM_COLOR} />
            <span className="text-[#FF0000] text-[10px] font-black uppercase tracking-[0.3em]">
              SYS 04 | Public Access
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            Nexus Video <span className="text-[#FF0000] italic">Gallery</span>
          </h1>
          <p className="mt-4 text-zinc-400 text-sm max-w-2xl leading-relaxed">
            Centrálna video galéria (Single Source of Truth). Archív kampaňových
            intier, outier a taktických CoDM herných záznamov pripravených na
            distribúciu do Matrixu.
          </p>

          {/* ======================================================================== */}
          {/* 📢 ADS SLOT 1: BANNER (Horizontálny Upsell Nadradeného Tieru)            */}
          {/* Umiestnenie: Pod Headerom / Hero sekciou, alebo tesne pod hlavným textom  */}
          {/* Konverzný cieľ: Predaj TIER členstva (PROMIUM 49 € / OMEGA 490 €)         */}
          {/* ======================================================================== */}
          <div className="w-full my-8">
            <ADS slotKey="BANNER" />
          </div>
        </header>

        {/* ========================================================================= */}
        {/* 🛑 SYSTEM STANDBY // AWAITING DEPLOYMENT (OFFLINE NODE) */}
        {/* ========================================================================= */}
        <div className="bg-[#050A0E]/90 border border-white/10 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl relative group">
          <div className="relative aspect-video w-full bg-black overflow-hidden border-b border-white/10">
            <img
              src={STANDBY_IMAGE}
              alt="SYS04 Nexus Video Gallery Standby"
              className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-700"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A0E] via-black/40 to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/80 px-3.5 py-1.5 rounded-xl border border-[#FF0000]/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#FF0000] animate-ping" />
              <span className="text-[9px] font-black tracking-widest text-[#FF0000] uppercase">
                SYSTEM STANDBY // AWAITING VIDEO DATA
              </span>
            </div>
          </div>

          <div className="p-6 md:p-10 text-left space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
              <div>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                  <Terminal size={20} style={{ color: DIM_COLOR }} />
                  SYS 04 // GALÉRIA VO VÝVOJI
                </h3>
                <p className="text-xs text-zinc-500 font-mono mt-1">
                  CORE_VERSION: {CORE_VERSION} | ASSETS: INTROS, OUTROS & CODM
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-lg bg-[#FF0000]/10 border border-[#FF0000]/30 text-[#FF0000] text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                  <Clock size={12} /> STANDBY
                </span>
                <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                  <Activity
                    size={12}
                    className="animate-pulse text-[#FF0000]"
                  />{" "}
                  AWAITING EXPORT
                </span>
              </div>
            </div>

            {/* ======================================================================== */}
            {/* 📢 ADS SLOT 2: GRID (In-Feed Natívna Karta v Mriežke Sektorov)            */}
            {/* Umiestnenie: Vnútri `.map(...)` zoznamu kariet, napr. po každom 6. uzle    */}
            {/* Konverzný cieľ: Okamžitý nákup OC Kreditov (500 OC až 16 500 OC)         */}
            {/* ======================================================================== */}
            <div className="col-span-full my-4 w-full">
              <ADS slotKey="GRID" />
            </div>

            <div className="p-4 bg-black/60 border border-white/5 rounded-2xl text-xs text-zinc-400 leading-relaxed space-y-2">
              <p className="text-white font-bold flex items-center gap-2">
                <ShieldAlert size={14} style={{ color: DIM_COLOR }} />
                Kampaňový a herný video arzenál
              </p>
              <p>
                Video payloady (180s Master, 60s Manifest, Gameplay záznamy a
                Kampaňové teasery) sú v procese nahrávania na video servery.
              </p>
            </div>

            <div className="pt-2 flex justify-start">
              <button
                onClick={handleBackHome}
                className="px-6 py-3 bg-black hover:bg-white/10 border border-white/20 hover:border-white text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 shadow-xl hover:scale-105"
              >
                <ArrowLeft size={14} style={{ color: DIM_COLOR }} />
                Návrat do Matrixu (Home)
              </button>
            </div>
            {/* ======================================================================== */}
            {/* 📢 ADS SLOT 3: STICKY (Spodná Kotva / Pre-Footer Terminal)                */}
            {/* Umiestnenie: Na samom spodku stránky, tesne nad globálnou pätou (Footer)  */}
            {/* Konverzný cieľ: B2B/B2P Konverzia – 18 IT Služieb Agentúry Nexus Agency   */}
            {/* ======================================================================== */}
            <div className="w-full mt-16 mb-8">
              <ADS slotKey="STICKY" />
            </div>
          </div>
        </div>
      </div>

      {/* <GlobalComponents themeColor={DIM_COLOR} />
      <GlobalHamburgerMenu activeTab="sys04" themeColor={DIM_COLOR} />
      <GlobalFooter themeColor={DIM_COLOR} /> */}
    </div>
  );
};

export default Sys04_VideoGallery;
