# Grittt coaching dashboard upgrade

## What will change
- Rework the home screen into the selected refined coaching dashboard: compact status header, clearer search and genre controls, stronger glass spin-wheel stage, and cleaner supporting sections.
- Apply the chosen White Smoke, Silver, Rosy Brown, and Indian Red palette with Abril Fatface headings and Cabin body text.
- Replace the busy icon field with fewer, more purposeful editorial line accents.
- Redesign the recording review so the overall score and most important coaching insight appear first.
- Expand AI feedback with category scores for ideas, structure, clarity, and delivery; specific evidence; prioritized improvements; and one practical next-attempt drill.
- Preserve all current topic, timer, recording, streak, reminder, settings, and model-explanation behavior.

## Technical details
- Update semantic design tokens and font loading rather than adding one-off colors.
- Extend the validated AI response shape and prompt, then update the review interface to match it.
- Keep AI errors visible and avoid fabricated audio metrics such as words-per-minute unless the model can reliably support them.
- Verify the home screen and full recording-to-feedback flow on desktop and mobile, including reduced-motion behavior.
