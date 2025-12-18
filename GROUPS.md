# Experiment Groups and URL Parameters

There are 6 distinct experimental groups. The group is determined by the `mode` and `persona` URL parameters.

| Group Name | URL Params | Description |
| :--- | :--- | :--- |
| **No AI - Familiar** | `mode=no_ai&persona=gpt` | Participants perform the task without AI, but answer post-survey questions as if a *familiar* AI (ChatGPT) were available. |
| **No AI - Unfamiliar** | `mode=no_ai&persona=generic` | Participants perform the task without AI, but answer post-survey questions as if an *unfamiliar* AI were available. |
| **Normal AI - Familiar** | `mode=automated&persona=gpt` | Participants use an AI assistant branded as "ChatGPT". |
| **Normal AI - Unfamiliar** | `mode=automated&persona=generic` | Participants use an AI assistant branded as a generic/new "AI Assistant". |
| **Sliders AI - Familiar** | `mode=tradeoff&persona=gpt` | Participants configure AI behavior using sliders before generation. AI branded as "ChatGPT". |
| **Sliders AI - Unfamiliar** | `mode=tradeoff&persona=generic` | Participants configure AI behavior using sliders before generation. AI branded as generic/new "AI Assistant". |

## Prolific Parameters

The following parameters are automatically appended by Prolific:
- `PROLIFIC_PID`: The participant's Prolific ID.
- `STUDY_ID`: The study ID.
- `SESSION_ID`: The session ID.

## Session Logic

1.  **URL Parsing**: The application parses `mode` and `persona` from the query string.
2.  **Logic Branching**:
    - `no_ai`: No AI tab is shown. Post-survey contains conditional questions based on `persona`.
    - `automated`: AI tab with direct generation.
    - `tradeoff`: AI tab with sliders (Tradeoff) before generation.
3.  **UI Customization**:
    - `persona=gpt`: "ChatGPT" branding (logo, text).
    - `persona=generic`: "AI Assistant" branding (generic logo, text).
