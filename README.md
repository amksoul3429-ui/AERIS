# AERIS — Personal Intelligence

**Your command. My attention.**

AERIS is an independent personal AI command assistant inspired by JARVIS, Alexa, Google Assistant, and Siri.

## Current experience
- JARVIS-inspired command center with responsive desktop and mobile layouts.
- Assistant chat with browser speech recognition (where supported) and spoken responses.
- Local commands for tasks, reminders, notes, time/date, web search, and opening common services.
- Six selectable companions: Auren, Kaien, Lucan, Zayden, Renji, and Xavian.
- Shared companion selection with ASTERIA on the same browser origin/profile.
- Dark and light themes and local-first persistence.

## Run and verify
```bash
npm install
npm run dev
npm test
npm run build
```

Enable GitHub Pages in repository settings and choose **GitHub Actions** as the deployment source.

Production URL: https://amksoul3429-ui.github.io/AERIS/

## Capability boundaries
- Voice input depends on browser SpeechRecognition support and microphone permission. Spoken replies use SpeechSynthesis.
- This first build includes local command handling. Open-ended generative AI requires a secure server-side provider; no API key is shipped in the browser.
- Email, calendar, smart-home, and device-control integrations are not connected yet. External actions should be opt-in and permission-aware.
- Tasks, reminders, notes, theme, and companion selection are stored in browser localStorage; they are not cloud-synced or encrypted at rest.
- Both apps share the companion key `aeris-asteria-companion-v1`. Since their GitHub Pages URLs share the `amksoul3429-ui.github.io` origin, they can synchronize in the same browser profile. This is not cross-device sync.

AERIS and ASTERIA remain independent applications. Only the selected companion identifier is shared.