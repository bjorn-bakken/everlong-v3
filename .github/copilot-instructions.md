# GitHub Copilot instructions: Everlong

This is a personal digital artwork and cinematic web experience. Read `ANIMATION_BRIEF.md` before proposing or making changes. The existing app already works on desktop, landscape phone, and portrait phone. Preserve that functionality.

## Non-negotiable constraints
- `assets/everlong-master-2x1.png` is an approved immutable 2048x1024 (2:1) master. NEVER edit, regenerate, crop, stretch, recolor, replace, or overwrite it. Never recreate baked-in text, dates, C, or B as separate permanent labels.
- Preserve `[hidden] { display: none !important; }` so Begin replaces the intro rather than pushing the stage below it.
- Preserve the portrait ending: a single complete 2:1 image, no zoomed duplicate behind it, subtitle fully visible.
- Preserve muted two-row portrait controls and the 14s + 3s quiet + 2.5s controls fade unless the user explicitly requests timing changes.
- Keep Begin, Replay, download, optional fullscreen, Spotify external link, and reduced-motion behavior. No autoplay audio.
- Do not introduce external APIs, tracking, dependencies, or hosted services without asking.

## Development style
- Work in small, testable stages from `ANIMATION_BRIEF.md`. Do not implement all phases in one pass.
- First inspect current `index.html`, `styles.css`, `script.js`, and image dimensions; do not assume file structure or replace working CSS wholesale.
- Use a transparent SVG overlay in the same coordinate system as the master (viewBox 0 0 2048 1024) for hand-traced filaments. Start with 3-5 carefully aligned paths, expose temporary debug path outlines, then turn them off.
- Use sparse Canvas particles only after SVG paths work. Keep particles attached to real filament paths; support low-power phones.
- Use one shared story timeline, with separate camera/layout profiles for portrait phone, landscape phone, and desktop.
- Keep overlays pointer-events:none; avoid covering controls and text. End with the untouched master alone.
- Honor `prefers-reduced-motion`, pause work in hidden tabs, and avoid unbounded animation loops.
- Explain files changed, how to run/test in VS Code WSL2 (`python3 -m http.server 8000`), and what the user should evaluate after each stage.

## First assignment
Implement ONLY stage 2 of the brief: a transparent, responsive SVG overlay with 3-5 hand-aligned paths that follow existing copper filaments and a toggleable debug view. Do not yet add particle effects, change timings, or alter the existing camera animation. Present a concise test checklist and stop for review.
