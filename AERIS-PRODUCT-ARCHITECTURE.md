# AERIS Product Architecture

AERIS is an independent personal command assistant with a JARVIS-inspired command center and the approachable voice interaction of mainstream digital assistants.

## Current foundation
- React, TypeScript, Vite.
- Responsive command center, chat workspace, task/reminder board, companion selector, and settings.
- Local command router for time/date, tasks, reminders, notes, web search, and opening common destinations.
- Browser SpeechRecognition and SpeechSynthesis, gated by browser support and permissions.
- Local-first persistence.
- Shared companion identifier contract: `aeris-asteria-companion-v1`.

## Guardrails
1. AI provider credentials must stay server-side, never in client bundles.
2. External integrations are opt-in and scope-limited.
3. Consequential or destructive actions require confirmation.
4. Only companion selection is shared with ASTERIA; app data and runtime remain independent.
5. Same-origin browser sync works within a browser profile. Cross-device sync needs authenticated backend infrastructure.

## Next integrations
- Secure server-side generative AI provider.
- Permissioned email and calendar integrations.
- Optional wake phrase only where supported and explicitly enabled.
- Device/smart-home connectors with action confirmation.
- Authenticated cross-device sync.
- Character portrait artwork and richer companion presence.