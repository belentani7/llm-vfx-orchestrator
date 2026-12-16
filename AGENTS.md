# AGENTS.md — Plantilla Unificada BELENTANI/NOIACORE

## ¿Qué es este repositorio

`_TEMPLATES` — Proyecto BELENTANI: _TEMPLATES

**Tipo**: config (web-app | python-lib | mcp-server | webgl-experience | data-pipeline | monorepo-package | documentation)

## Stack Unificado

### Frontend / WebGL
- **TypeScript** + **React** (si aplica) / Vanilla ES Modules
- **Vite** (dev/build) o **Next.js** (SSR)
- **Three.js r187+** con **WebGPURenderer** → fallback **WebGL2**
- **GSAP** para animaciones
- **WGSL / GLSL ES 3.00** para shaders
- **KTX2 (Basis Universal)** para texturas GPU
- **GLB (glTF 2.0/2.1) + Meshopt/Draco** para geometría

### Backend / Python Core
- **Python 3.12+** (3.15 preferred: lazy imports, UTF-8 default, free-threading opcional)
- **uv** para gestión de dependencias y entornos (`uv init`, `uv add`, `uv run`)
- **FastAPI** / **Starlette** para APIs
- **Pydantic v2** para validación
- **DuckDB** (analítica embebida) + **SQLite** (OLTP embebido) + **PostgreSQL + pgvector** (producción)
- **LanceDB / Qdrant** para búsqueda vectorial (embeddings CLAP 512d)
- **Polars / PyArrow / Apache Parquet** para Big Data columnar
- **WebDataset (.tar.zst shards)** para datasets multimedia masivos

### Audio / DSP
- **Web Audio API** + **AudioWorklet** (hilo de audio 2.67 ms @48kHz)
- **Opus 96 kbps** (web/streaming) + **FLAC -8** (archivo lossless)
- **loudnorm=I=-14:TP=-1.5** (Spotify/Audio streaming standard)
- **librosa / soundfile / pyloudnorm / ffmpeg** para procesamiento Python
- **CLAP embeddings** (512d) para búsqueda semántica de audio

### Agentes / MCP
- **MCP Python SDK v2.3.0** (`MCPServer`, `mcp-types`, OTel, stdio/Streamable HTTP)
- **Protocolo MCP 2026-07-28** (stateless, `server/discover`, MRTR, Tasks extension)
- **Transporte**: `stdio` (local) + `streamable-http` (remoto)
- **Servidores MCP estándar**: `filesystem-mcp`, `database-mcp`, `audio-mcp`, `graphics-mcp`, `webgl-mcp`, `agent-mcp`, `memory-mcp`, `knowledge-mcp`, `analytics-mcp`

### Datos / Big Data
- **Apache Parquet** (128 MB - 1 GB row groups, Zstd)
- **Apache Arrow IPC** (.arrow/.feather, zero-copy Python↔Rust/C++)
- **Zarr v3** (chunks 1-16 MB, Blosc/Zstd) para tensores/espectrogramas
- **Safetensors** para pesos de modelos
- **Data Lake**: Bronze (raw) → Silver (clean/Parquet) → Gold (app-ready)

### Infraestructura
- **Node.js 20+**, **pnpm** workspaces para monorepos
- **Docker** / **OCI** containers
- **HTTP/3 (QUIC)**, **WebTransport**, **WebSockets**
- **Brotli** (web) / **Zstandard** (archivos) para compresión
- **SHA-256** content-addressable storage para deduplicación

## Cómo ejecutar

### Python (uv)
```bash
uv sync                    # Instala deps desde uv.lock
uv run python -m _TEMPLATES  # Ejecuta módulo
uv add paquete         # Añade dependencia
```

### Node.js (pnpm)
```bash
pnpm install               # Instala deps
pnpm dev                   # Desarrollo
pnpm build                 # Build producción
pnpm typecheck             # TypeScript check
pnpm lint                  # ESLint
pnpm test                  # Tests
```

### MCP Server
```bash
uv run server.py           # stdio transport
uv run server.py --transport streamable-http  # HTTP transport
```

## Despliegue

- **Frontend**: Vercel / Cloudflare Pages / GitHub Pages (static export)
- **Backend**: Railway / Fly.io / Cloudflare Workers / Docker
- **MCP**: stdio (local) o Streamable HTTP (remoto con auth)
- **Datos**: MinIO/S3 + DuckDB/Parquet + Qdrant/LanceDB

### Checklist pre-deploy
- [ ] Build exitoso (`pnpm build` / `uv run python -m build`)
- [ ] Typecheck limpio (`pnpm typecheck` / `uv run pyright`)
- [ ] Lint limpio (`pnpm lint` / `uv run ruff check`)
- [ ] Tests pasan (`pnpm test` / `uv run pytest`)
- [ ] gitleaks limpio (`gitleaks detect --source .`)
- [ ] No secretos en `.env`, `.env.local`, `secrets/**`, `*.pem`, `id_rsa*`
- [ ] Variables de entorno en User scope: `[Environment]::SetEnvironmentVariable("KEY", "val", "User")`

## Seguridad

- **NUNCA** commitear `.env`, claves, secretos, `*.pem`, `id_rsa*`
- **gitleaks** en pre-commit y CI (`.gitleaks.toml` estándar)
- Rotar claves expuestas inmediatamente (VERCEL_OIDC_TOKEN, API keys, etc.)
- Secrets solo en variables de entorno de usuario (Windows)
- Citar claves: nombre + últimos 4 chars máximo
- `AGENTS.md`, `hygiene.yml`, `.cursor/rules/hygiene.mdc` obligatorios en raíz

## Licencia

MIT (código del ecosistema © Pedro Marcos Santos Belentani).

## Idioma de documentación

**Português > Español > English (+ Català)**

---

*Plantilla generada por NOIACORE forge. Personalizar _TEMPLATES, Proyecto BELENTANI: _TEMPLATES, config, _TEMPLATES antes de usar.*

<!-- BELENTANI-10X-SMALL-MODELS:BEGIN -->
## Protocolo 10× (Modelos Pequeños) y Taxonomía
- **Manifiesto inmutable:** `C:\Users\USER\.belentani\MANIFESTO_INMUTABLE_BELENTANI.md` (`.sha256` verificable; no editar en silencio).
- **Dividir en 10 lotes (~10% c/u):** En modelos pequeños o contexto acotado, dividir TODA tarea, lectura o cambio en 10 micro-pasos atómicos (`01/10` alcance → `02/10` contrato → `03/10` repro/test → `04..06/10` slices → `07/10` a11y/perf → `08/10` gitleaks → `09/10` lint/build/test → `10/10` smoke + checkpoint). Leer máximo ~100 líneas por vista.
- **Nem toda ferramenta é repositório:** Separar **Repos Git** (código + tests + historial) de **Herramientas/CLIs/MCPs/Skills/Scripts** (`.noiacore/mcp-servers`, `Desktop/VibeClean`, `BELENTANI-AGENT-TOOLS`, `.belentani/agent-harness`, `gh`/`uv`/`gitleaks`) y de **Artefactos/Mídia/Backups** (`G:\Mi unidad`, Desktop dumps). No contar herramientas como repos ni forzar plantillas de app sobre utilidades.
- **Botón Honesto y privacidad:** Reportar solo `PASÓ | FALLÓ | NO EJECUTADO | NO APLICA` con salida real; nunca leer `00_PRIVADO_SENSIBLE/**`, `04_LEGAL_Y_DEFENSA/**` ni credenciales; mantener separados artista, clientes y educación.
<!-- BELENTANI-10X-SMALL-MODELS:END -->
