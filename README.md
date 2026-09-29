# Speech Spark

Build a minimal, mobile-first web app called "Unprompted" for impromptu speaking practice. Dark mode by default, minimal and trendy design, large buttons, clear typography, responsive on mobile and desktop.

Core flow:

Home screen shows a big "Spin" button and the user's current daily streak (e.g. "🔥 3 days") at the top. There will be an option to jump on the second page, where it will show an search bar option to narrow down the topics if students want to practice speaking about a topic in particular genre. Also If the student has'nt attempted the impromptu speaking practice for about 12 hours, then a mail will be sent to the student to remind about the streak.

### 1. Categories & Genres

Include the full list of genres with icons:

- General ✦

- Personal Finance 💰

- Entrepreneurship 🚀

- Startups 🌱

- Tech / AI 🤖

- Fitness 💪

- Nutrition 🥗

- Productivity ⚡

- History 📜
- Geography ⛰️

- Literature 📚

- Psychology 🧠

- Economics 📈

- Philosophy 🏛️

- Marketing 🎯

### 2. Topic Nature & Examples

Topics must consist of well-researched theories, psychological/economic paradoxes, mental models, and concrete scientific observations easily searchable on Google Scholar. 

Provide a mock database/JSON of topics following this caliber:

- Psychology: Affective Forecasting (Impact Bias), Hedonic Treadmill, Cognitive Dissonance, Dunning-Kruger Effect

- Economics: Simpson's Paradox, Goodhart's Law, Cobra Effect, Tragedy of the Commons

- Philosophy: Lindy Effect, Ship of Theseus, Pascal's Wager, Popper's Paradox of Tolerance

- Marketing: Positioning Theory, Decoy Effect, Mere-Exposure Effect, Social Proof

- Tech / AI: Moravec's Paradox, Amara's Law, Paperclip Maximizer

- Personal Finance / Startups: Sequence of Returns Risk, Blitzscaling, Innovator's Dilemma

### 3. UI Requirements

- Search Bar: Real-time text search bar at the top filtering topics by keyword,  natureof the topic, or concept.

- Category Filter: Visual category chips/pills or a sidebar to filter topics by genre.

- Topic Cards: Display cards showing:

  - Topic Name

  - Genre Tag (with icon)

  - An interactive button to select the topic for an impromptu speech practice session. Each topic has a short category label shown above it.

Below the topic, let the user pick a prep time between 1 and 10 minutes using a slider, then click "Start Prep Timer."

The prep timer counts down in minutes:seconds with a circular progress ring. When it reaches zero (or the user clicks "Start Speech Now"), move to the speech phase.

The speech phase is a fixed 1-minute countdown timer, also with a circular progress ring, that turns red/orange and shows a "wrap it up" warning in the last 10 seconds.

During the 1-minute speech, use the browser's microphone (MediaRecorder API) to record the user's voice. Show a pulsing "Recording…" indicator. Let the user stop early or let it auto-stop at 1 minute.

After recording stops, show an audio player so the user can listen back, plus a "Generate AI Explanation" button.

Clicking "Generate AI Explanation" calls an AI API with the topic and asks for a short, clear 4-6 sentence spoken-style explanation of the topic, suitable as a model answer for a 1-minute talk. Display the result below.

Track a daily streak: completing one full session (topic + timer + recording) in a day increases the streak by 1. If a day is missed, the streak resets. Store streaks and session history in a database, using an anonymous device-based ID (no login required for now, but structure it so real accounts could be added later).

Design direction: use a "spotlight on a stage" visual theme — dark near-black background, warm amber/gold as the main accent color (not neon green), with the topic shown like a glowing cue card. Use a clean sans-serif for body text and a monospace font for the timer numbers to give it a stopwatch feel. Keep everything big-button and thumb-friendly for mobile.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://gritttspeak.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/363b90e4-7bd7-4ccd-97d6-19cea9f8a6dc).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
