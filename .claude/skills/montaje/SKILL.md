---
name: montaje
description: >-
  Ensamblar proyectos ya existentes (Next.js/React, shadcn, WebGL galaxias) sin demos ni scaffolding. Usar cuando haya que montar, unir, deduplicar o dejar listo para producción código que ya está en el workspace o viene de Drive. No usar para diseñar features nuevas.
triggers: []
category: frontend
tools: ["read", "write", "edit", "bash"]
requires: []
provides: ["montaje"]
version: 1.0
---

# Montaje

## CONTRACT
Integrar y dejar listo-para-producción código YA existente (Next.js/React, shadcn, WebGL galaxias) sin generar demos, scaffolding ni features nuevas. Solo unir, deduplicar y ensamblar. 1. Inventario del material (workspace o Drive): componentes, assets, config, dependencias.

## TRIGGERS
- (see description)

## PROCEDURE
# Montaje
## CONTRACT
Integrar y dejar listo-para-producción código YA existente (Next.js/React, shadcn, WebGL galaxias) sin generar demos, scaffolding ni features nuevas. Solo unir, deduplicar y ensamblar.
## PROCEDURE
1. Inventario del material (workspace o Drive): componentes, assets, config, dependencias.
2. Mapear piezas a una estructura de app coherente; decidir puntos de unión.
3. Deduplicar: una sola fuente de cada componente/util/token; eliminar copias.
4. Ensamblar: conectar rutas/imports/assets; resolver conflictos de versión y nombres.
5. Verificar build real (npm run build, exit 0), typecheck, y consola sin errores.
6. Limpiar artefactos temporales; no dejar node_modules/dist mezclados con fuentes.
## RULES
- NO crear demos ni scaffolds vacíos; si falta código real, reportar el hueco.
- NO añadir features nuevas; el alcance es ensamblaje.
- Preservar el contenido/estilo del usuario; no reescribir sin pedido explícito.
- Assets versionados (?v=YYYYMMDD) para romper caché tras desplegar.

## REFERENCES
- (inline)

## Cross-References
- **web-clone** (C:\Users\USER\.noiacore\skills-downloads\open-design-main\open-design-main\skills\web-clone\SKILL.md) — Reverse-engineer external sites for reference integration. Use web-clone to extract components/patterns from external sites, then use montaje to assemble them into the project.

## TROUBLESHOOTING
- 5. Verificar build real (npm run build, exit 0), typecheck, y consola sin errores.
