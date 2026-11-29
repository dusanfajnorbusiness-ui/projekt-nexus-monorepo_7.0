/* eslint-disable no-undef */
// ============================================================================
// 👑 PROJECT NEXUS — OS GENESIS EDITION (SYS03 MASTER DATASET V20.95)
// Súbor: @shared/data/ADS_data.js
// Status: 100% GROUNDED // 26 AUTONOMOUS CONVERSION NODES (TIERS + SHOP + SERVICES)
// ============================================================================

export const GOOGLE_ADSENSE_CLIENT_ID = "ca-pub-9823971449382290";

export const KOFI_URLS = {
  TIERS: "https://ko-fi.com/cybertech_architect/tiers",
  SHOP: "https://ko-fi.com/cybertech_architect/shop",
  COMMISSIONS: "https://ko-fi.com/cybertech_architect/commissions",
};

// ============================================================================
// 📦 1. REGISTER 26 PROMO KAMPANÍ (TIERS / PACKS / 18x SERVICES)
// ============================================================================
export const NEXUS_CAMPAIGNS = {
  // --- 👑 3x ČLENSTVÁ (TIERS) ---
  TIERS: [
    {
      id: "CAMP_TIER_PRO",
      tag: "PROMIUM PROTOKOL // RANK 1",
      title: "PRESTAŇ SI MATRIX PRENAJÍMAŤ ➔ ZÍSKAJ ROOT ACCESS",
      desc: "Odomkni PROMIUM za 49 € / mes. a odstráň 100 % reklamného šumu z celého OS Genesis.",
      btnText: "ODOMKNÚŤ PROMIUM (49 €)",
      link: KOFI_URLS.TIERS,
      accentColor: "#00FF00",
    },
    {
      id: "CAMP_TIER_OMEGA",
      tag: "OMEGAMIUM MASTER KEY // RANK 2",
      title: "VLASTNI KĽÚČ K CELÉMU OS GENESIS A 16 DIMENZIÁM",
      desc: "Získaj OMEGAMIUM za 69 € / mes. Neobmedzené sťahovanie PDF archívov a Master Media Player.",
      btnText: "ZÍSKAŤ OMEGAMIUM (69 €)",
      link: KOFI_URLS.TIERS,
      accentColor: "#FFD700",
    },
    {
      id: "CAMP_TIER_MASTER",
      tag: "MASTER ARCHITECT // VIP KERNEL",
      title: "PRIAMY PRÍSTUP DO HLAVNEJ STROJOVNE ARCHITEKTA",
      desc: "Najvyšší prístup za 149 € / mes. Osobný mentoring, privátne konzultácie a architektonický dohľad.",
      btnText: "VSTÚPIŤ DO STROJOVNE (149 €)",
      link: KOFI_URLS.TIERS,
      accentColor: "#FF003C",
    },
  ],

  // --- ⚡ 5x KREDITNÉ BALÍKY (OC PACKS) ---
  SHOP: [
    {
      id: "CAMP_PACK_POCKET",
      tag: "POCKET PACK // 500 OC KREDITOV",
      title: "RÝCHLA ENERGIA PRE ODOMKNUTIE KĽÚČOVÝCH DOKUMENTOV",
      desc: "Dobi si 500 OC kreditov len za 5 € a okamžite odomykaj KaaS manuály a single uzly.",
      btnText: "KÚPIŤ POCKET PACK (5 €)",
      link: KOFI_URLS.SHOP,
      accentColor: "#00FF66",
    },
    {
      id: "CAMP_PACK_STARTER",
      tag: "STARTER PACK // 2 500 OC KREDITOV",
      title: "OPTIMÁLNY ŠTART PRE PRIESKUM MATRIXU",
      desc: "Získaj 2 500 OC kreditov za 25 €. Ideálna zásoba na sťahovanie technických dossiers.",
      btnText: "KÚPIŤ STARTER PACK (25 €)",
      link: KOFI_URLS.SHOP,
      accentColor: "#00F0FF",
    },
    {
      id: "CAMP_PACK_MARATHON",
      tag: "MARATHON PACK // 5 500 OC (BEST VALUE)",
      title: "HLBOKÝ DEEP-WORK PONOR BEZ ZASTAVENIA",
      desc: "Získaj 5 500 OC za 50 € (500 OC bonus gratis). Masívna rezerva pre vývojárov a operátorov.",
      btnText: "AKTIVOVAŤ MARATHON (50 €)",
      link: KOFI_URLS.SHOP,
      accentColor: "#FF8800",
    },
    {
      id: "CAMP_PACK_OMEGA",
      tag: "OMEGA KEY PACK // 16 500 OC",
      title: "KOMPLETNÁ LICENCIA PRE VŠETKY SUBDOMÉNY",
      desc: "16 500 OC kreditov za 150 €. Odomkni masívne datasety a kompletnú vedomostnú knižnicu.",
      btnText: "KÚPIŤ OMEGA PACK (150 €)",
      link: KOFI_URLS.SHOP,
      accentColor: "#FFD700",
    },
    {
      id: "CAMP_PACK_FOUNDER",
      tag: "FOUNDER'S PACK // LIFETIME PRÍSTUP",
      title: "DOŽIVOTNÝ PRÍSTUP DO MONOLITU BEZ ĎALŠÍCH POPLATKOV",
      desc: "Limitovaná edícia zakladateľského kľúča za 500 €. Neobmedzený Lifetime prístup navždy.",
      btnText: "ZÍSKAŤ FOUNDER PASS (500 €)",
      link: KOFI_URLS.SHOP,
      accentColor: "#E0E0E0",
    },
  ],

  // --- 🛠️ 18x AGENTÚRNE SLUŽBY (SERVICES) ---
  SERVICES: [
    {
      id: "SRV_01",
      tag: "SLUŽBA 01 // UI-UX DIAGNOSTIKA",
      title: "AUDIT WEBU A NULOVÁ TOLERANCIA VIZUÁLNEHO BALASTU",
      desc: "Kompletný audit použiteľnosti a odstránenie trecích plôch, ktoré ti zabíjajú konverzie.",
      btnText: "OBJEDNAŤ AUDIT (50 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#00f0ff",
    },
    {
      id: "SRV_02",
      tag: "SLUŽBA 02 // FRONT-END CHIRURGIA",
      title: "OPRAVA REACT, VITE A SCSS KÓDU V ŠTANDARDE V20",
      desc: "Presné chirurgické rezy bez prepisovania celého projektu. Ghost Mode rendering.",
      btnText: "REZERVOVAŤ CHIRURGIA (120 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#00ff66",
    },
    {
      id: "SRV_03",
      tag: "SLUŽBA 03 // EXCEL DIAGNOSTIKA",
      title: "ORGANIZÁCIA DÁT A AUTOMATIZÁCIA TABULIEK",
      desc: "Premeň chaotické riadky na prehľadný automatizovaný dátový monolit.",
      btnText: "UPRATAŤ EXCEL (45 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#107c41",
    },
    {
      id: "SRV_04",
      tag: "SLUŽBA 04 // VIRTUÁLNA ADMINISTRATÍVA",
      title: "PREPIS DÁT, FORMÁTOVANIE A DIGITÁLNY PORIADOK",
      desc: "Rýchla a precízna správa dát bez straty kontextu a sémantických chýb.",
      btnText: "DELEGOVAŤ PRÁCU (30 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#999999",
    },
    {
      id: "SRV_05",
      tag: "SLUŽBA 05 // SÉMANTICKÁ DEKOMPRESIA",
      title: "ÚPRAVA A UPRATOVANIE TEXTOV BEZ VÁGNEHO BALASTU",
      desc: "Dekomprimujeme tvoje myšlienky do úderných, predajných a čitateľných štruktúr.",
      btnText: "VYČISTIŤ TEXT (40 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#f39c12",
    },
    {
      id: "SRV_06",
      tag: "SLUŽBA 06 // PREDAJNÝ COPYWRITING",
      title: "PÍSANIE PRÍSPEVKOV A SKRIPTOV, KTORÉ SKUTOČNE PREDAJÚ",
      desc: "Kyberneticky cielené texty a predajné lieviky postavené na psychológii nákupu.",
      btnText: "NAPÍSAŤ SKRIPTY (60 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#e74c3c",
    },
    {
      id: "SRV_07",
      tag: "SLUŽBA 07 // GHOSTWRITING",
      title: "TVORBA ODBORNÝCH E-BOOKOV, ŠTÚDIÍ A PRÍRUČIEK",
      desc: "Kompletné spracovanie tvojho know-how do publikovateľného prémiového diela.",
      btnText: "ZADAŤ GHOSTWRITING (150 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#9b59b6",
    },
    {
      id: "SRV_08",
      tag: "SLUŽBA 08 // DYNAMICKÝ STRIH VIDEÍ",
      title: "SHORTS & REELS STRIH S EXTRÉMNYM RETENTION EFFECTOM",
      desc: "Rýchly strih, zvukový dizajn a kinetické titulky prispôsobené pre sociálne siete.",
      btnText: "OBJEDNAŤ STRIH (40 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#ff0055",
    },
    {
      id: "SRV_09",
      tag: "SLUŽBA 09 // CODM TAKTICKÝ SUPPORT",
      title: "HERNÁ INTELLIGENCE & OPTIMALIZÁCIA NASTAVENÍ",
      desc: "Profesionálna konfigurácia senzitivity, hud a taktické manuály pre víťazstvo.",
      btnText: "ZÍSKAŤ SUPPORT (25 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#2ecc71",
    },
    {
      id: "SRV_10",
      tag: "SLUŽBA 10 // FF VII ULTIMATE LICENCIA",
      title: "B2B LICENCIA NA PREDAJ HERNEJ BIBLIE FINAL FANTASY VII",
      desc: "Získaj komerčné práva na distribúciu kompletného analytického rozboru FF VII.",
      btnText: "KÚPIŤ B2B LICENCIU (200 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#00ced1",
    },
    {
      id: "SRV_11",
      tag: "SLUŽBA 11 // FF VIII ULTIMATE LICENCIA",
      title: "B2B LICENCIA NA HERNO-ANALYZOVANÝ MANUÁL FF VIII",
      desc: "Exkluzívne komerčné práva na predaj kompletného strategického kánonu FF VIII.",
      btnText: "KÚPIŤ B2B LICENCIU (200 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#4682b4",
    },
    {
      id: "SRV_12",
      tag: "SLUŽBA 12 // TRINITY APPS DEV",
      title: "REZERVÁCIA VÝVOJOVEJ KAPACITY PRE VLASTNÚ APLIKÁCIU",
      desc: "Vývoj PWA, webových a desktopových systémov na mieru v ekosystéme V20.",
      btnText: "REZERVOVAŤ VÝVOJ (250 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#e67e22",
    },
    {
      id: "SRV_13",
      tag: "SLUŽBA 13 // B2B ENTERPRISE LICENCIA",
      title: "NEXUS FRANCHISE & ARCHITEKTONICKÝ KLON MONOLITU",
      desc: "Kompletné nasadenie vlastného digitálneho ekosystému s autonómnou infraštruktúrou.",
      btnText: "ENTERPRISE INŠPEKCIA (500 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#d4af37",
    },
    {
      id: "SRV_14",
      tag: "SLUŽBA 14 // SEO ARCHITEKTÚRA",
      title: "PRERENDER SNAPSHOT & GLOBÁLNA INDEXÁCIA UZLOV",
      desc: "Premeň SPA aplikáciu na nepriestrelný statický stroj milovaný vyhľadávačmi.",
      btnText: "OPTIMALIZOVAŤ SEO (90 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#27ae60",
    },
    {
      id: "SRV_15",
      tag: "SLUŽBA 15 // AUDIT CLOUD INFRAŠTRUKTÚRY",
      title: "SUPABASE, FIREBASE & GOOGLE DRIVE OPTIMALIZÁCIA",
      desc: "Eliminuj zbytočné mesačné cloudové poplatky a nastav správne bezpečnostné pravidlá.",
      btnText: "AUDITNÝ SCAN (80 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#3498db",
    },
    {
      id: "SRV_16",
      tag: "SLUŽBA 16 // CYBER-BRUTALISM BRANDING",
      title: "UNIKÁTNY VIZUÁLNY IDENTITY PACK PRE TECH ZNAČKY",
      desc: "Odstráň generickú sterilnú nudu. Daj svojmu webu mechanickú hĺbku a rešpekt.",
      btnText: "VYTVORIŤ BRAND (180 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#e84393",
    },
    {
      id: "SRV_17",
      tag: "SLUŽBA 17 // DISCOVERY CONSULTATION",
      title: "STRATEGICKÝ 60-MINÚTOVÝ HOVOR S ARCHITEKTOM",
      desc: "Priama diagnostika tvojho projektu, odstránenie slepých uličiek a akčný plán.",
      btnText: "DOHODNÚŤ HOVOR (70 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#0984e3",
    },
    {
      id: "SRV_18",
      tag: "SLUŽBA 18 // FULL-STACK EXPRESS FIX",
      title: "NÚDZOVÁ ZÁCHRANA ZHRÚTENÉHO PRODUKČNÉHO KÓDU",
      desc: "Oprava kritických chýb do 24 hodín. Keď ti horí produkcia a potrebuješ seniora.",
      btnText: "NÚDZOVÝ ZÁSAH (160 €)",
      link: KOFI_URLS.COMMISSIONS,
      accentColor: "#d63031",
    },
  ],
};

// ============================================================================
// 🎲 2. AUTONÓMNY NÁHODNÝ GENERÁTOR KAMPANÍ (ZERO OVERHEAD)
// ============================================================================
export const getRandomPromo = (category = "TIERS") => {
  const catKey = String(category || "TIERS").toUpperCase();

  if (catKey === "AUTO") {
    const all = [
      ...NEXUS_CAMPAIGNS.TIERS,
      ...NEXUS_CAMPAIGNS.SHOP,
      ...NEXUS_CAMPAIGNS.SERVICES,
    ];
    return all[Math.floor(Math.random() * all.length)];
  }

  const pool = NEXUS_CAMPAIGNS[catKey] || NEXUS_CAMPAIGNS.TIERS;
  return pool[Math.floor(Math.random() * pool.length)];
};

// ============================================================================
// ⚙️ 3. ŠTRUKTURÁLNE GOOGLE SLOTY (V20 SSOT)
// ============================================================================
export const ADS_CONFIG = {
  TIERS: {
    slotId: "nexus-ad-tiers",
    googleClient: GOOGLE_ADSENSE_CLIENT_ID,
    googleSlot: "1234567890",
    format: "horizontal",
    category: "TIERS",
  },
  SHOP: {
    slotId: "nexus-ad-shop",
    googleClient: GOOGLE_ADSENSE_CLIENT_ID,
    googleSlot: "0987654321",
    format: "rectangle",
    category: "SHOP",
  },
  SERVICES: {
    slotId: "nexus-ad-services",
    googleClient: GOOGLE_ADSENSE_CLIENT_ID,
    googleSlot: "1122334455",
    format: "horizontal",
    category: "SERVICES",
  },
  AUTO: {
    slotId: "nexus-ad-auto",
    googleClient: GOOGLE_ADSENSE_CLIENT_ID,
    googleSlot: "1234567890",
    format: "horizontal",
    category: "AUTO",
  },
};

// 🛡️ Spätná kompatibilita (Aliasy)
ADS_CONFIG.BANNER = ADS_CONFIG.TIERS;
ADS_CONFIG.GRID = ADS_CONFIG.SHOP;
ADS_CONFIG.STICKY = ADS_CONFIG.SERVICES;
// ADS_CONFIG.homepageLeaderboard = ADS_CONFIG.TIERS;
// ADS_CONFIG.hubGridBreaker = ADS_CONFIG.SHOP;