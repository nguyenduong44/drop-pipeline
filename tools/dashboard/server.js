const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT || 3333);
const DROP_ROOT = path.resolve(__dirname, '..', '..');

const IGNORED_DIRS = new Set([
  '_templates',
  'tools',
  'skills',
  'trends',
  'prompts',
  'data',
  'node_modules',
  '.git',
  '.agents',
  '.claude',
]);

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function isValidStoreName(name) {
  return typeof name === 'string' && /^[a-zA-Z0-9_-]+$/.test(name) && !IGNORED_DIRS.has(name);
}

function resolveStoreDir(storeName) {
  if (!isValidStoreName(storeName)) return null;
  const dir = path.resolve(DROP_ROOT, storeName);
  if (!dir.startsWith(DROP_ROOT + path.sep)) return null;
  const statusPath = path.join(dir, 'STATUS.json');
  const storePath = path.join(dir, 'store.json');
  if (!fs.existsSync(statusPath) || !fs.existsSync(storePath)) return null;
  return dir;
}

function readJsonSafe(filePath) {
  if (!fs.existsSync(filePath)) return { exists: false, data: null, error: null };
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return { exists: true, data: JSON.parse(raw), error: null };
  } catch (err) {
    return { exists: true, data: null, error: err.message };
  }
}

function writeJsonAtomic(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function readTextSafe(filePath) {
  if (!fs.existsSync(filePath)) return '';
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return '';
  }
}

function normalizeResearch(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (Array.isArray(raw.products)) return raw;
  // Backward compatibility for legacy single-product stores (e.g. gadget-store)
  const list = Array.isArray(raw.candidates)
    ? raw.candidates
    : raw.product
      ? [{ product_id: raw.product.product_id || 'item-01', ...raw.product }]
      : [];
  return { ...raw, products: list };
}

function loadProductContents(storeDir) {
  const productsDir = path.join(storeDir, '02-content', 'products');
  const items = [];
  if (fs.existsSync(productsDir)) {
    const files = fs.readdirSync(productsDir).filter((f) => f.endsWith('.json')).sort();
    for (const file of files) {
      const res = readJsonSafe(path.join(productsDir, file));
      if (res.data) {
        items.push({ file, ...res.data });
      }
    }
  }
  // Fallback for legacy single product-content.json
  if (items.length === 0) {
    const legacy = readJsonSafe(path.join(storeDir, '02-content', 'product-content.json'));
    if (legacy.data) items.push({ file: 'product-content.json', ...legacy.data });
  }
  return items;
}

app.get('/api/stores', (_req, res) => {
  const entries = fs.readdirSync(DROP_ROOT, { withFileTypes: true });
  const stores = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = resolveStoreDir(entry.name);
    if (!dir) continue;
    const storeJson = readJsonSafe(path.join(dir, 'store.json')).data || {};
    const statusJson = readJsonSafe(path.join(dir, 'STATUS.json')).data || {};
    stores.push({
      name: entry.name,
      store: storeJson,
      status: statusJson,
    });
  }
  stores.sort((a, b) => a.name.localeCompare(b.name));
  res.json({ stores });
});

app.get('/api/stores/:store', (req, res) => {
  const dir = resolveStoreDir(req.params.store);
  if (!dir) return res.status(404).json({ error: 'Store khong ton tai hoac thieu STATUS.json/store.json' });

  const storeJson = readJsonSafe(path.join(dir, 'store.json'));
  const statusJson = readJsonSafe(path.join(dir, 'STATUS.json'));
  const researchRaw = readJsonSafe(path.join(dir, '01-research', 'research.json'));
  const storeCopy = readJsonSafe(path.join(dir, '02-content', 'store-copy.json'));
  const draftMap = readJsonSafe(path.join(dir, '03-theme', 'draft-map.json'));

  res.json({
    name: req.params.store,
    store: storeJson.data,
    status: statusJson.data,
    handoff: readTextSafe(path.join(dir, 'HANDOFF.md')),
    research: normalizeResearch(researchRaw.data),
    storeCopy: storeCopy.data,
    productContents: loadProductContents(dir),
    marketingBrief: readTextSafe(path.join(dir, '02-content', 'marketing-brief.md')),
    draftMap: draftMap.data,
    anglesMd: readTextSafe(path.join(dir, '04-ads', 'angles.md')),
  });
});

app.post('/api/stores/:store/gate1', (req, res) => {
  const dir = resolveStoreDir(req.params.store);
  if (!dir) return res.status(404).json({ error: 'Store khong ton tai' });

  const statusPath = path.join(dir, 'STATUS.json');
  const statusRes = readJsonSafe(statusPath);
  if (!statusRes.data) return res.status(400).json({ error: 'Khong doc duoc STATUS.json' });

  const chosen = Array.isArray(req.body.chosen_products)
    ? [...new Set(req.body.chosen_products.map(String))]
    : [];
  const chosenSet = new Set(chosen);
  const heroes = Array.isArray(req.body.hero_products)
    ? [...new Set(req.body.hero_products.map(String))].filter((id) => chosenSet.has(id))
    : [];

  if (chosen.length === 0) {
    return res.status(400).json({ error: 'Can chon it nhat 1 san pham vao chosen_products' });
  }

  const nextStatus = {
    ...statusRes.data,
    chosen_products: chosen,
    hero_products: heroes,
    step: '02-content',
    status: 'todo',
    updated_at: todayISO(),
  };
  writeJsonAtomic(statusPath, nextStatus);
  res.json({ ok: true, status: nextStatus });
});

app.post('/api/stores/:store/gate2', (req, res) => {
  const dir = resolveStoreDir(req.params.store);
  if (!dir) return res.status(404).json({ error: 'Store khong ton tai' });

  const statusPath = path.join(dir, 'STATUS.json');
  const statusRes = readJsonSafe(statusPath);
  if (!statusRes.data) return res.status(400).json({ error: 'Khong doc duoc STATUS.json' });

  const nextStatus = {
    ...statusRes.data,
    step: '03-theme',
    status: 'todo',
    updated_at: todayISO(),
  };
  writeJsonAtomic(statusPath, nextStatus);
  res.json({ ok: true, status: nextStatus });
});

app.post('/api/stores/:store/mapping/approve', (req, res) => {
  const dir = resolveStoreDir(req.params.store);
  if (!dir) return res.status(404).json({ error: 'Store khong ton tai' });

  const statusPath = path.join(dir, 'STATUS.json');
  const statusRes = readJsonSafe(statusPath);
  if (!statusRes.data) return res.status(400).json({ error: 'Khong doc duoc STATUS.json' });

  const mapPath = path.join(dir, '03-theme', 'draft-map.json');
  const mapRes = readJsonSafe(mapPath);
  if (mapRes.data && Array.isArray(mapRes.data.mappings)) {
    const confirmedIds = Array.isArray(req.body?.confirmed_ids)
      ? new Set(req.body.confirmed_ids.map(String))
      : null;
    const updatedMappings = mapRes.data.mappings.map((item) => ({
      ...item,
      confirmed: confirmedIds ? confirmedIds.has(item.product_id) : true,
    }));
    writeJsonAtomic(mapPath, { ...mapRes.data, mappings: updatedMappings });
  }

  const nextStatus = {
    ...statusRes.data,
    mapping_approved: true,
    updated_at: todayISO(),
  };
  writeJsonAtomic(statusPath, nextStatus);
  res.json({ ok: true, status: nextStatus });
});

app.post('/api/stores/:store/gate3', (req, res) => {
  const dir = resolveStoreDir(req.params.store);
  if (!dir) return res.status(404).json({ error: 'Store khong ton tai' });

  const statusPath = path.join(dir, 'STATUS.json');
  const statusRes = readJsonSafe(statusPath);
  if (!statusRes.data) return res.status(400).json({ error: 'Khong doc duoc STATUS.json' });

  const nextStatus = {
    ...statusRes.data,
    step: '04-ads',
    status: 'todo',
    updated_at: todayISO(),
  };
  writeJsonAtomic(statusPath, nextStatus);
  res.json({ ok: true, status: nextStatus });
});

app.listen(PORT, () => {
  console.log(`DROP Local Review Dashboard running at http://localhost:${PORT}`);
});
