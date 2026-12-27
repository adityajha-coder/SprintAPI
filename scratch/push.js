// SprintAPI — Universal Data Pusher

// Please read CONTRIBUTING.md for full information and instructions on
// how to use this script.

const fs = require('fs');
const path = require('path');

const TARGET = "tools"; // Options: "apis" | "tools" | "vsc-ext" | "chrome-ext" | "ai-skills" | "ai-models"

const NEW_ITEMS = [
  // { name: "Example Tool", desc: "Description here.", url: "https://example.com", cat: "Core Utilities", openSource: true },
  // { name: "Example API", desc: "API description.", url: "https://api.example.com", category: "Miscellaneous", auth: "API Key", cors: true, pricing: "Free" },
  // { name: "Example Extension", desc: "Extension description.", id: "publisher.extension-id", cat: "Essentials" },
  // { name: "Example Skill", desc: "Skill description.", url: "https://github.com/org/repo", cat: "Coding & Architecture", ecosystem: ["Universal"], installCmd: "npx skills add org/repo", openSource: true },
  // { name: "Example Model", provider: "Org", desc: "Model description.", url: "https://huggingface.co/org/model", modality: "LLM", params: "8B", sizeBucket: "7B–14B", context: "128K", license: "Apache 2.0", runWith: ["Ollama"], ollamaCmd: "ollama run model:8b" },
];

const DATA_DIR = path.join(__dirname, '..', 'data');

const FILES = {
  apis:         path.join(DATA_DIR, 'apis.json'),
  tools:        path.join(DATA_DIR, 'tools.json'),
  'vsc-ext':    path.join(DATA_DIR, 'extensions.json'),
  'chrome-ext': path.join(DATA_DIR, 'chrome-extensions.json'),
  'ai-skills':  path.join(DATA_DIR, 'ai-skills.json'),
  'ai-models':  path.join(DATA_DIR, 'ai-models.json'),
};

// Load all data
const allData = {};
for (const [key, filePath] of Object.entries(FILES)) {
  allData[key] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

// Build a global set of ALL names across ALL files (for duplicate detection)
function extractNames(data, type) {
  if (type === 'apis' || type === 'ai-models') {
    // flat array of objects
    return data.map(item => item.name.toLowerCase());
  }
  // tools, extensions, chrome-extensions, ai-skills use { cat, items: [...] }
  return data.flatMap(cat => cat.items.map(item => item.name.toLowerCase()));
}

const globalNames = new Set();
for (const [type, data] of Object.entries(allData)) {
  for (const name of extractNames(data, type)) {
    globalNames.add(name);
  }
}

console.log(`\nScanned all ${Object.keys(FILES).length} JSON files — ${globalNames.size} total unique items found.`);

// Filter out duplicates
const toAdd = NEW_ITEMS.filter(item => {
  if (globalNames.has(item.name.toLowerCase())) {
    console.log(`  [skip] Duplicate: "${item.name}"`);
    return false;
  }
  return true;
});

if (toAdd.length === 0) {
  console.log(`\nNothing to add — all ${NEW_ITEMS.length} items are duplicates or list is empty.\n`);
  process.exit(0);
}

console.log(`\nAdding ${toAdd.length} new item(s) to ${TARGET}...\n`);

// Push items into the target file
const targetData = allData[TARGET];

if (TARGET === 'apis') {
  // apis.json is a flat array — just push directly
  for (const item of toAdd) {
    const entry = {
      name: item.name,
      desc: item.desc,
      url: item.url,
      category: item.category,
      auth: item.auth || 'None',
      cors: item.cors !== undefined ? item.cors : true,
      pricing: item.pricing || 'Free',
    };
    targetData.push(entry);
    console.log(`  [+] ${item.name} -> ${item.category}`);
  }
} else if (TARGET === 'ai-models') {
  for (const item of toAdd) {
    targetData.push({
      name: item.name,
      provider: item.provider,
      desc: item.desc,
      url: item.url,
      modality: item.modality,
      params: item.params,
      sizeBucket: item.sizeBucket,
      ...(item.context ? { context: item.context } : {}),
      license: item.license,
      ...(item.runWith ? { runWith: item.runWith } : {}),
      ...(item.ollamaCmd ? { ollamaCmd: item.ollamaCmd } : {}),
    });
    console.log(`  [+] ${item.name} (${item.provider})`);
  }
} else {
  // tools, vsc-ext, chrome-ext, ai-skills use { cat, items: [...] }
  for (const item of toAdd) {
    const catName = item.cat;
    if (!catName) {
      console.log(`  [warn] Skipping "${item.name}" — no "cat" field specified.`);
      continue;
    }

    let catEntry = targetData.find(c => c.cat === catName);
    if (!catEntry) {
      catEntry = { cat: catName, items: [] };
      targetData.push(catEntry);
      console.log(`  [new] Created category: "${catName}"`);
    }

    // Build the item object based on target type
    const entry = { name: item.name, desc: item.desc };

    if (TARGET === 'tools') {
      entry.url = item.url;
      entry.openSource = Boolean(item.openSource);
    } else if (TARGET === 'vsc-ext') {
      entry.id = item.id;
    } else if (TARGET === 'chrome-ext') {
      entry.id = item.id;
      if (item.icon) entry.icon = item.icon;
    } else if (TARGET === 'ai-skills') {
      entry.url = item.url;
      if (item.ecosystem) entry.ecosystem = item.ecosystem;
      if (item.installCmd) entry.installCmd = item.installCmd;
      entry.openSource = item.openSource !== false;
    }

    catEntry.items.push(entry);
    console.log(`  [+] ${item.name} -> ${catName}`);
  }
}

// Write back
fs.writeFileSync(FILES[TARGET], JSON.stringify(targetData, null, 2));
console.log(`\nDone! Wrote ${toAdd.length} item(s) to ${path.basename(FILES[TARGET])}\n`);
