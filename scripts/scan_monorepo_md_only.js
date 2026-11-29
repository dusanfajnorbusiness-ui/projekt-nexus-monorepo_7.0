
// ============================================================================
// 👑 NEXUS MONOREPO 7.0: PURE MARKDOWN METADATA FORGE (MD ONLY)
// SUBSYSTEMS: 7.0 MASTER | 7.1 CORE | 7.2 AGENCY | 7.3 SUBDOMENS | SCRIPTS
// ============================================================================

const fs = require('fs');
const path = require('path');

// Koreň celého monorepa
const ROOT_DIR = path.normalize('D:/Projects/projekt-nexus-monorepo_7.0');

// Cieľový priečinok výhradne pre MD výstupy
const OUTPUT_DIR = path.join(ROOT_DIR, 'STROM_METADATA_MD');

// Vytvorenie cieľového priečinka, ak ešte neexistuje
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`📁 [VYTVORENÝ PRIEČINOK]: ${OUTPUT_DIR}`);
}

// Definícia subsystémov monorepa
const SUBSYSTEMS = [
  { id: '7.1', filePrefix: '01_STROM-PROJEKT-NEXUS-7.1.md', name: 'PROJEKT NEXUS (OS GENESIS)', folder: 'projekt-nexus-monorepo_7.1' },
  { id: '7.2', filePrefix: '02_STROM-NEXUS-AGENCY-7.2.md', name: 'NEXUS AGENCY INFRASTRUCTURE', folder: 'nexus-agency-monorepo_7.2' },
  { id: '7.3', filePrefix: '03_STROM-SUBDOMENS-7.3.md', name: 'SUBDOMENS ARCHITECTURE', folder: 'subdomens-monorepo_7.3' },
  { id: 'CORE', filePrefix: '04_STROM-SCRIPTS-CORE.md', name: 'GLOBAL SCRIPTS & ENGINE', folder: 'scripts' }
];

console.log(`⚡ [NEXUS FORGE]: Spúšťam generovanie čistých MD stromov pre: ${ROOT_DIR}`);

// Kategórie pre triedenie súborov
function getCategory(relativePath) {
  const norm = relativePath.replace(/\\/g, '/').toLowerCase();
  
  if (norm.match(/\.(png|jpg|jpeg|webp|svg|ico|mp3|wav|mp4)$/) || norm.includes('/public/assets') || norm.includes('/images/')) {
    return '🖼️ **PUBLIC ASSETS & MEDIA**';
  }
  if (norm.endsWith('.ps1') || norm.endsWith('.sh') || norm.endsWith('.bat') || norm.includes('/scripts/')) {
    return '⚙️ **AUTOMATION & SCRIPTS**';
  }
  if (norm.includes('/components/') || norm.endsWith('.jsx') || norm.endsWith('.tsx')) {
    return '🧩 **REACT & UI COMPONENTS**';
  }
  if (norm.includes('/data/') || norm.endsWith('.json') || norm.endsWith('.csv')) {
    return '🗄️ **DATA REGISTRIES & CONFIGS**';
  }
  if (norm.includes('/subpages/') || norm.includes('/tiers/') || norm.includes('/dimensions/')) {
    return '💠 **SUBPAGES & DIMENSIONS**';
  }
  if (norm.includes('/pages/') || norm.includes('/routes/')) {
    return '📄 **ROUTING PAGES & VIEWS**';
  }
  if (norm.endsWith('.md')) {
    return '📑 **MARKDOWN & PROTOCOLS**';
  }
  return '🛠️ **ROOT CONFIGURATION & OTHER**';
}

function initCategoryBucket() {
  return {
    '🖼️ **PUBLIC ASSETS & MEDIA**': [],
    '⚙️ **AUTOMATION & SCRIPTS**': [],
    '🧩 **REACT & UI COMPONENTS**': [],
    '🗄️ **DATA REGISTRIES & CONFIGS**': [],
    '💠 **SUBPAGES & DIMENSIONS**': [],
    '📄 **ROUTING PAGES & VIEWS**': [],
    '📑 **MARKDOWN & PROTOCOLS**': [],
    '🛠️ **ROOT CONFIGURATION & OTHER**': []
  };
}

// Rekurzívne prechádzanie zložky
function scanFolder(dir, baseSubsystemDir, categories) {
  try {
    const items = fs.readdirSync(dir);
    for (const item of items) {
      if (['node_modules', '.git', '.vscode', 'build', 'dist', '.cache', '.firebase', 'temp', 'tmp'].includes(item)) {
        continue;
      }

      const fullPath = path.join(dir, item);
      let stat;
      try {
        stat = fs.statSync(fullPath);
      } catch (err) {
        continue;
      }

      if (stat.isDirectory()) {
        scanFolder(fullPath, baseSubsystemDir, categories);
      } else {
        const relToSubsystem = path.relative(baseSubsystemDir, fullPath).replace(/\\/g, '/');
        const cat = getCategory(relToSubsystem);

        categories[cat].push({
          relPath: relToSubsystem,
          sizeKb: (stat.size / 1024).toFixed(2) + ' KB',
          sizeBytes: stat.size,
          mtime: stat.mtime.toISOString().replace('T', ' ').substring(0, 19)
        });
      }
    }
  } catch (err) {
    console.error(`❌ [ERROR]: Zlyhalo čítanie ${dir}: ${err.message}`);
  }
}

// Formátovanie čistého Markdownu pre jeden modul
function buildMarkdownDoc(title, headerInfo, categories) {
  let md = `# 👑 ${title}\n\n`;
  md += `${headerInfo}\n\n`;
  md += '---\n\n';

  for (const [catTitle, files] of Object.entries(categories)) {
    if (files.length === 0) continue;
    md += `### ${catTitle} (${files.length} súborov)\n\n`;
    md += '| 📄 **Relatívna Cesta** | ⚖️ **Veľkosť** | ⏱️ **Posledná Úprava** |\n';
    md += '| :--- | :--- | :--- |\n';

    files.sort((a, b) => a.relPath.localeCompare(b.relPath));
    for (const file of files) {
      md += `| \`${file.relPath}\` | ${file.sizeKb} | \`${file.mtime}\` |\n`;
    }
    md += '\n';
  }
  return md;
}

// ============================================================================
// VÝKONNÁ ČASŤ
// ============================================================================
let globalTotalFiles = 0;
let globalTotalBytes = 0;
const masterCategories = initCategoryBucket();
const subsystemSummaries = [];

for (const sub of SUBSYSTEMS) {
  const subPath = path.join(ROOT_DIR, sub.folder);
  if (!fs.existsSync(subPath)) {
    console.warn(`⚠️ [SKIP]: Priečinok ${sub.folder} neexistuje.`);
    continue;
  }

  const subCategories = initCategoryBucket();
  scanFolder(subPath, subPath, subCategories);

  let subFilesCount = 0;
  let subSizeBytes = 0;

  for (const [catKey, files] of Object.entries(subCategories)) {
    subFilesCount += files.length;
    for (const f of files) {
      subSizeBytes += f.sizeBytes;
      // Priradenie aj do celkového master stromu 7.0
      masterCategories[catKey].push({
        relPath: `${sub.folder}/${f.relPath}`,
        sizeKb: f.sizeKb,
        sizeBytes: f.sizeBytes,
        mtime: f.mtime
      });
    }
  }

  globalTotalFiles += subFilesCount;
  globalTotalBytes += subSizeBytes;

  subsystemSummaries.push({
    name: sub.name,
    folder: sub.folder,
    count: subFilesCount,
    sizeMb: (subSizeBytes / (1024 * 1024)).toFixed(2) + ' MB'
  });

  // Uloženie samostatného .md súboru pre subsystém
  const subMdContent = buildMarkdownDoc(
    `${sub.name} (MONOREPO ${sub.id})`,
    `**Priečinok:** \`${sub.folder}\` | **Počet súborov:** ${subFilesCount} | **Veľkosť:** ${(subSizeBytes / (1024 * 1024)).toFixed(2)} MB\n**Dátum skenu:** ${new Date().toISOString().replace('T', ' ').substring(0, 19)}`,
    subCategories
  );

  const subOutFile = path.join(OUTPUT_DIR, sub.filePrefix);
  fs.writeFileSync(subOutFile, subMdContent, 'utf-8');
  console.log(`✅ [MD GENEROVANÉ]: ${sub.filePrefix}`);
}

// Generovanie MASTER súboru 7.0 (kompletný celok)
let masterHeader = `**Koreň monorepa:** \`${ROOT_DIR}\` | **Celkovo súborov:** ${globalTotalFiles} | **Celková veľkosť:** ${(globalTotalBytes / (1024 * 1024)).toFixed(2)} MB\n`;
masterHeader += `**Dátum skenu:** ${new Date().toISOString().replace('T', ' ').substring(0, 19)}\n\n`;
masterHeader += `### 📊 Súhrnná matrica subsystémov\n\n`;
masterHeader += `| Subsystém | Priečinok | Počet Súborov | Veľkosť |\n`;
masterHeader += `| :--- | :--- | :--- | :--- |\n`;

for (const s of subsystemSummaries) {
  masterHeader += `| **${s.name}** | \`${s.folder}\` | ${s.count} súborov | ${s.sizeMb} |\n`;
}

const masterContent = buildMarkdownDoc(
  'MASTER METADATA MATRIX: MONOREPO 7.0 (CELOK)',
  masterHeader,
  masterCategories
);

const masterOutFile = path.join(OUTPUT_DIR, '00_MASTER-STROM-MONOREPO-7.0.md');
fs.writeFileSync(masterOutFile, masterContent, 'utf-8');
console.log(`✅ [MD GENEROVANÉ]: 00_MASTER-STROM-MONOREPO-7.0.md`);

console.log(`\n=============================================================`);
console.log(`🎉 [DOKONČENÉ]: Všetky Markdown reporty sú uložené v:`);
console.log(`📂 ${OUTPUT_DIR}`);
console.log(`📊 Celkovo: ${globalTotalFiles} súborov | ${(globalTotalBytes / (1024 * 1024)).toFixed(2)} MB`);
console.log(`🚫 JSON/JS súbory: 0 (čisté MD formátovanie)`);
console.log(`=============================================================\n`);
