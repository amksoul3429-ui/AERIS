# AERIS Product Architecture

AERIS is an independent personal command assistant with a JARVIS-inspired command center and approachable voice interaction.

## Product foundations
- React, TypeScript, Vite, responsive UI, dark/light themes.
- Local command router for time/date, tasks, reminders, notes, web search, and opening allowlisted common destinations.
- Browser SpeechRecognition and SpeechSynthesis, gated by browser support and permissions.
- Dedicated task/reminder and notes workspaces.
- Local persistence and user-controlled JSON export/import.
- Optional server-side AI endpoint adapter. Endpoint receives the active companion profile and recent conversation context; provider credentials must remain server-side.
- Shared companion identifier contract: `aeris-asteria-companion-v1`.

## AI endpoint contract
AERIS sends POST JSON containing `app`, `message`, `messages`, and `companion`. It accepts `reply`, `response`, or OpenAI-compatible `choices[0].message.content`. HTTPS is required except localhost development. Do not place provider keys in the client.

## Guardrails and limitations
1. AI provider credentials stay server-side, never in client bundles.
2. External integrations are opt-in and scope-limited.
3. Consequential or destructive actions require confirmation.
4. Only companion selection is shared with ASTERIA; app data and runtime remain independent.
5. Same-origin browser sync works within a browser profile. Cross-device sync needs authenticated backend infrastructure.
6. Reminder notifications run while the app is open; browser notifications are permission-dependent and are not guaranteed after the browser/device closes.
7. Local browser storage is not encrypted at rest or cloud-synced.

## Future integrations
- Hosted and authenticated AI service.
- Permissioned email and calendar integrations.
- Optional wake phrase only where supported and explicitly enabled.
- Device/smart-home connectors with action confirmation.
- Authenticated cross-device sync.
- Character portrait artwork and richer companion presence.
