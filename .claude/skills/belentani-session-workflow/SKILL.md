---
name: belentani-session-workflow
description: >-
  Documenta el flujo de sesiones, checkpoints de 11 secciones, memoria de proyecto y reglas duraderas del ecosistema Belentani (Windows 11, PowerShell 5.1, MiMoCode). Úsala cuando se pregunte cómo trabajan las sesiones, cómo se leen sesiones previas, qué estructura tiene un checkpoint o cómo promover descubrimientos a MEMORY.md.
triggers: []
category: belentani-meta
tools: ["read", "write", "edit"]
requires: []
provides: ["belentani-session-workflow"]
version: 1.0
---

# Belentani Session Workflow

## CONTRACT
Define how sessions persist state: checkpoints (11 sections), project memory (MEMORY.md), per-task progress, and how durable discoveries get promoted. - Session checkpoint: sessions/<sid>/checkpoint.md — 11 sections: active intent, next action, directives, task tree, current work, files, learnings, errors, live resources, design decisions, open notes.

## TRIGGERS
- (see description)

## PROCEDURE
# BELENTANI Session Workflow
## CONTRACT
Define how sessions persist state: checkpoints (11 sections), project memory (MEMORY.md), per-task progress, and how durable discoveries get promoted.
## STRUCTURE
- Session checkpoint: sessions/<sid>/checkpoint.md — 11 sections: active intent, next action, directives, task tree, current work, files, learnings, errors, live resources, design decisions, open notes.
- Project memory: projects/<pid>/MEMORY.md — context, rules, architecture decisions, durable cross-task knowledge.
- Per-task progress: sessions/<sid>/tasks/<id>/progress.md — subagent findings.
- Global memory: global/MEMORY.md — user prefs + cross-project feedback.
- Scratchpad: sessions/<sid>/notes.md — free-form entries (quotes, open questions, cross-project obs).
## WORKFLOW
1. On session start, rebuild context from checkpoint + MEMORY + notes (do not re-read fully if already injected).
2. Checkpoint writer is sole curator of checkpoint.md; agents do not edit it mid-task.
3. Promote to MEMORY.md only: project-level rules (Rules), architectural decisions, durable cross-session facts.
4. Use targeted Grep/Read for specific past details, not full re-reads.
## RULES
- Never create ad-hoc memory files (learning.md, scratch.md); use notes.md.
- Verify stale memory claims before acting (functions/files/flags change).

## REFERENCES
- (inline)

## TROUBLESHOOTING
- Follow standard debugging
