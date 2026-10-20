import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'apps.json');

app.use(express.json({ limit: '15mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const DEFAULT_DATA = {
  hubConfig: {
    title: 'Vínculos Masters',
    subtitle: 'Centro de comando y lanzador directo para todas mis aplicaciones',
    openInNewTab: true
  },
  apps: [
    {
      id: 'app-render-dashboard',
      name: 'Render Dashboard',
      url: 'https://dashboard.render.com',
      description: 'Panel de administración de mis servidores y despliegues en la nube',
      category: 'Infraestructura',
      logoType: 'favicon',
      logoValue: 'https://www.google.com/s2/favicons?sz=128&domain_url=https://render.com',
      accentColor: '#46E3B7',
      pinned: true,
      createdAt: '2026-10-18T15:00:00.000Z'
    },
    {
      id: 'app-github-repos',
      name: 'Mis Repositorios GitHub',
      url: 'https://github.com',
      description: 'Código fuente y control de versiones de mis aplicaciones',
      category: 'Desarrollo',
      logoType: 'icon',
      logoValue: 'code',
      accentColor: '#6366F1',
      pinned: true,
      createdAt: '2026-10-18T15:01:00.000Z'
    }
  ]
};

async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf-8');
  }
}

async function readStore() {
  await ensureDataFile();
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

async function writeStore(data) {
  await ensureDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Obtener todas las aplicaciones y configuración del Hub
app.get('/api/store', async (_req, res) => {
  try {
    const store = await readStore();
    res.json(store);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo leer el almacenamiento de vínculos.', details: error.message });
  }
});

// Sincronizar o reemplazar todo el estado (Crear/Editar/Reordenar/Importar)
app.put('/api/store', async (req, res) => {
  try {
    const { hubConfig, apps } = req.body;
    if (!Array.isArray(apps)) {
      return res.status(400).json({ error: 'El formato de la lista de aplicaciones no es válido.' });
    }
    const current = await readStore();
    const updated = {
      hubConfig: {
        ...current.hubConfig,
        ...(hubConfig || {})
      },
      apps
    };
    await writeStore(updated);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar los cambios en el servidor.', details: error.message });
  }
});

// Crear o actualizar una aplicación individual
app.post('/api/apps', async (req, res) => {
  try {
    const appData = req.body;
    if (!appData || !appData.name || !appData.url) {
      return res.status(400).json({ error: 'El nombre y el vínculo (URL) son obligatorios.' });
    }

    const store = await readStore();
    const existingIndex = store.apps.findIndex((item) => item.id === appData.id);

    if (existingIndex >= 0) {
      store.apps[existingIndex] = { ...store.apps[existingIndex], ...appData };
    } else {
      store.apps.unshift({
        id: appData.id || `app-${Date.now()}`,
        name: appData.name.trim(),
        url: appData.url.trim(),
        description: (appData.description || '').trim(),
        category: (appData.category || 'General').trim(),
        logoType: appData.logoType || 'favicon',
        logoValue: appData.logoValue || '',
        accentColor: appData.accentColor || '#6366F1',
        pinned: Boolean(appData.pinned),
        createdAt: new Date().toISOString()
      });
    }

    await writeStore(store);
    res.status(201).json(store);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo guardar la aplicación.', details: error.message });
  }
});

// Eliminar una aplicación por ID
app.delete('/api/apps/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const store = await readStore();
    store.apps = store.apps.filter((item) => item.id !== id);
    await writeStore(store);
    res.json(store);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo eliminar la aplicación.', details: error.message });
  }
});

// Healthcheck para Render
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Fallback para SPA
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Vínculos Masters ejecutándose en http://localhost:${PORT}`);
});
