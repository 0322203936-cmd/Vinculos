# 🚀 Vínculos Masters

Portal central y lanzador de aplicaciones web donde puedes registrar todas tus apps eligiendo su **Logo**, **Nombre**, **Categoría** y **Vínculo (URL)** para abrirlas con un solo clic.

## ✨ Características Principales
- **5 Formas de elegir el Logo de cada App:**
  1. **Auto Web (Favicon HD):** Extrae automáticamente el ícono oficial del vínculo que coloques.
  2. **Subir Imagen:** Sube cualquier imagen desde tu PC (o pega con `Ctrl + V` en el modal) con compresión automática WebP.
  3. **URL de Imagen:** Pega el enlace directo a un logo externo.
  4. **Ícono Pro:** Galería integrada de íconos vectoriales con colores de acento personalizables.
  5. **Iniciales / Monograma:** Genera una insignia con las letras o emoji que prefieras.
- **Persistencia Híbrida Inteligente:** Guarda tus aplicaciones tanto en el servidor (`data/apps.json`) como en `localStorage` del navegador + botones de **Respaldo (Exportar / Importar JSON)**.
- **Buscador Instantáneo (Atajo `/`) y Filtros por Categorías.**
- **Fijar en Favoritos (★)** para mantener tus apps principales siempre arriba.

---

## 💻 Ejecutar en Local

```bash
npm install
npm start
```
Abre en tu navegador: `http://localhost:3000`

---

## ☁️ Cómo desplegar en Render (2 Opciones)

### Opción A: Web Service (Con Backend Node.js incluido)
1. Sube esta carpeta a un repositorio de **GitHub**.
2. Entra a [Render Dashboard](https://dashboard.render.com/) y haz clic en **New +** -> **Web Service** (o **Blueprint** para que lea automáticamente el archivo `render.yaml`).
3. Si lo configuras manualmente:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

### Opción B: Static Site (100% Gratis y Ultrarrápido)
Si prefieres desplegarlo como sitio estático en Render:
1. En Render haz clic en **New +** -> **Static Site**.
2. Configura **Publish Directory:** `public`.
3. ¡Listo! La aplicación detecta automáticamente si no hay servidor y funciona al 100% con almacenamiento en navegador y respaldos JSON.
