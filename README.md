# AERIS — Personal Intelligence

**Your command. My attention.**

AERIS is an independent personal command assistant inspired by the cinematic presence of JARVIS and the approachable voice interaction of Alexa, Google Assistant, and Siri.

## Product workspace
- Responsive command center with dark/light themes and mobile navigation.
- Assistant chat with browser speech recognition and spoken responses where supported.
- Local command handling for time/date, tasks, reminders, notes, web search, and opening common services.
- Optional generative-AI endpoint adapter. The browser sends conversation context and the active companion to a secure server endpoint; provider credentials must remain server-side.
- Dedicated task/reminder workspace, personal notes workspace, and six selectable companions.
- Companion selection synchronizes with ASTERIA on the same browser profile/origin.
- Local persistence for tasks, reminders, notes, theme, assistant endpoint, and conversation history.
- Reminder notifications when the app is open and browser notifications are permitted.
- Local-first browser storage and user-controlled local data reset.

## Run and verify
```bash
npm install
npm run dev
npm test
npm run build
```

Production URL: https://amksoul3429-ui.github.io/AERIS/

## AI endpoint contract
Set the endpoint in **Settings → AI intelligence connection**. It must be an HTTPS URL (localhost is allowed during development). AERIS sends:
```json
{
  "app": "AERIS",
  "message": "the latest user message",
  "messages": [{"role": "user", "content": "..." }],
  "companion": {"id": "auren", "name": "Auren", "personality": "..."}
}
```
The endpoint should return JSON with a `reply` string. For compatibility, `response` and OpenAI-compatible `choices[0].message.content` are also accepted. Configure provider API keys and authentication only on your server; never ship secrets in this frontend. AERIS does not include an AI provider key or claim to have a live model connection by default.

## Capability and privacy boundaries
- Voice recognition depends on browser SpeechRecognition support and microphone permission. Spoken replies use SpeechSynthesis.
- Local commands work without an AI provider. Open-ended reasoning requires the optional endpoint above.
- Reminder alerts run while the app is open; browser notifications require permission. This is not a guaranteed background alarm when the browser/device is closed.
- Email, calendar, smart-home, and operating-system control are not connected. These need explicit integrations and permission scopes.
- Tasks, reminders, notes, and conversations remain in browser localStorage unless the user configures their own AI endpoint. They are not cloud-synced or encrypted at rest.
- Companion selection uses `aeris-asteria-companion-v1`. Because the two GitHub Pages projects share the same origin, same-browser/profile synchronization works. This is not cross-device sync.

AERIS and ASTERIA remain independent applications. Only the selected companion identifier is shared.
