
// ============================================================================
// 👑 NEXUS MONOREPO 7.0: ARCHITECTURAL METADATA FORGE (MD + JSON)
// SUBSYSTEMS: 7.1 (PROJEKT NEXUS) | 7.2 (NEXUS AGENCY) | 7.3 (SUBDOMENS)
// ============================================================================

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.normalize('D:/Projects/projekt-nexus-monorepo_7.0');

// Definícia subsystémov monorepa
const SUBSYSTEMS = [
  { id: '7.1', name: 'PROJEKT NEXUS (OS GENESIS)', folder: 'projekt-nexus-monorepo_7.1' },
  { id: '7.2', name: 'NEXUS AGENCY', folder: 'nexus-agency-monorepo_7.2' },
  { id: '7.3', name: 'SUBDOMENS ARCHITECTURE', folder: 'subdomens-monorepo_7.3' },
  { id: 'CORE', name: 'GLOBAL SCRIPTS & UTILS', folder: 'scripts' }
];

console.log(`⚡ [NEXUS FORGE V7.0]: Spúšťam multi-modulárny sken pre: ${ROOT_DIR}`);

// Kategórie pre presnú klasifikáciu aktív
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

// Rekurzívny skener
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
        const relToRoot = path.relative(ROOT_DIR, fullPath).replace(/\\/g, '/');
        const cat = getCategory(relToSubsystem);

        categories[cat].push({
          relPath: relToSubsystem,
          relToRoot: relToRoot,
          sizeBytes: stat.size,
          sizeKb: (stat.size / 1024).toFixed(2) + ' KB',
          mtime: stat.mtime.toISOString().replace('T', ' ').substring(0, 19)
        });
      }
    }
  } catch (err) {
    console.error(`❌ [ERROR]: Zlyhalo čítanie ${dir}: ${err.message}`);
  }
}

// Generovanie Markdown formátu pre modul
function generateModuleMarkdown(subsystem, categories, totalFiles, totalSizeBytes) {
  let md = `# 👑 ${subsystem.name} (MONOREPO ${subsystem.id})\n`;
  md += `**Root priečinok:** \`${subsystem.folder}\` | **Súborov:** ${totalFiles} | **Veľkosť:** ${(totalSizeBytes / (1024 * 1024)).toFixed(2)} MB\n`;
  md += `**Skenované dňa:** ${new Date().toISOString().replace('T', ' ').substring(0, 19)}\n\n`;
  md += '---\n\n';

  for (const [catTitle, files] of Object.entries(categories)) {
    if (files.length === 0) continue;
    md += `### ${catTitle} (${files.length} súborov)\n\n`;
    md += '| 📄 **Relatívna Cesta v Module** | ⚖️ **Veľkosť** | ⏱️ **Posledná Úprava** |\n';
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
// EXEKÚCIA
// ============================================================================
const masterSummary = {
  timestamp: new Date().toISOString(),
  monorepoRoot: ROOT_DIR,
  totalFiles: 0,
  totalSizeBytes: 0,
  subsystems: {}
};

let masterMarkdown = `# 👑 MASTER REGISTER METADÁT: MONOREPO 7.0\n`;
masterMarkdown += `**Koreňový adresár:** \`${ROOT_DIR}\` | **Dátum:** ${new Date().toISOString().replace('T', ' ').substring(0, 19)}\n\n`;
masterMarkdown += `## 📊 Prehľad Subsystémov Monorepa\n\n`;
masterMarkdown += `| Subsystém | Priečinok | Počet Súborov | Celková Veľkosť |\n`;
masterMarkdown += `| :--- | :--- | :--- | :--- |\n`;

for (const sub of SUBSYSTEMS) {
  const subPath = path.join(ROOT_DIR, sub.folder);
  if (!fs.existsSync(subPath)) {
    console.warn(`⚠️ [POZOR]: Priečinok ${sub.folder} neexistuje, preskakujem.`);
    continue;
  }

  const subCategories = initCategoryBucket();
  scanFolder(subPath, subPath, subCategories);

  let subFilesCount = 0;
  let subSizeBytes = 0;
  Object.values(subCategories).forEach(arr => {
    subFilesCount += arr.length;
    subSizeBytes += arr.reduce((acc, f) => acc + f.sizeBytes, 0);
  });

  masterSummary.totalFiles += subFilesCount;
  masterSummary.totalSizeBytes += subSizeBytes;

  masterSummary.subsystems[sub.folder] = {
    name: sub.name,
    id: sub.id,
    fileCount: subFilesCount,
    sizeKb: (subSizeBytes / 1024).toFixed(2) + ' KB',
    sizeMb: (subSizeBytes / (1024 * 1024)).toFixed(2) + ' MB',
    data: subCategories
  };

  masterMarkdown += `| **${sub.name}** | \`${sub.folder}\` | ${subFilesCount} súborov | ${(subSizeBytes / (1024 * 1024)).toFixed(2)} MB |\n`;

  // Uloženie individuálneho .md a .json pre subsystém priamo do koreňa monorepa
  const slug = sub.folder.toLowerCase();
  const mdPath = path.join(ROOT_DIR, `strom-metadata-${slug}.md`);
  const jsonPath = path.join(ROOT_DIR, `strom-metadata-${slug}.json`);

  fs.writeFileSync(mdPath, generateModuleMarkdown(sub, subCategories, subFilesCount, subSizeBytes), 'utf-8');
  fs.writeFileSync(jsonPath, JSON.stringify(subCategories, null, 2), 'utf-8');

  console.log(`✅ [OK]: Vygenerované registre pre ${sub.folder} -> (.md + .json)`);
}

masterMarkdown += '\n---\n';
masterSummary.totalSizeMb = (masterSummary.totalSizeBytes / (1024 * 1024)).toFixed(2) + ' MB';

// Zápis Master súborov
const masterMdPath = path.join(ROOT_DIR, 'MASTER-STROM-MONOREPO-7.0.md');
const masterJsonPath = path.join(ROOT_DIR, 'MASTER-STROM-MONOREPO-7.0.json');

fs.writeFileSync(masterMdPath, masterMarkdown, 'utf-8');
fs.writeFileSync(masterJsonPath, JSON.stringify(masterSummary, null, 2), 'utf-8');

console.log(`\n======================================================`);
console.log(`🎉 [DOKONČENÉ]: Všetky výstupy pripravené v ${ROOT_DIR}:`);
console.log(`   📑 MASTER MD:   MASTER-STROM-MONOREPO-7.0.md`);
console.log(`   🗄️ MASTER JSON: MASTER-STROM-MONOREPO-7.0.json`);
console.log(`   📊 CELKOVO:     ${masterSummary.totalFiles} súborov | ${masterSummary.totalSizeMb} MB`);
console.log(`======================================================\n`);