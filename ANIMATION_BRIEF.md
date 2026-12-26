# EVERLONG: Animation brief

## Emotional purpose
A private, cinematic experience inspired by two intense moments, 18.12.26 and 22.12.26. Express anticipation, breakthrough, vulnerability, a restless second surge, and a quiet wish for the moments to last. Never imply a promise about what follows. The animation should feel musical and organic, not like a generic fireworks or lightning effect.

## Approved master
`assets/everlong-master-2x1.png` is an immutable 2048x1024, exact 2:1 artwork. It includes the exact title `EVERLONG`, subtitle `If only moments like these could last forever...`, dates, and discreet C/B. Do not modify pixels, typography, placement, color, crop, or aspect ratio. Use non-destructive overlays. At the end, the master must be shown whole and unoccluded.

## Visual language
- Midnight blue-black background, delicate copper filaments, warm ivory peaks.
- The filaments are *paths of feeling*, not electricity bolts or fireworks.
- Trace the visible copper filaments using a few carefully hand-aligned SVG paths (normalized viewBox 0 0 2048 1024), then animate short light segments with stroke-dasharray/dashoffset and opacity. SVG should be transparent and pointer-events:none.
- Optional Canvas layer for very sparse, short-lived particles/glints constrained to those paths. Do not add independent random trajectories or a third focal point.
- Favor brief irregular local highlights over uniform glowing tubes. Keep significant dark negative space.
- Make C, B, and dates emerge subtly at the end, but never recreate or double the printed letters: reveal the original pixels by lifting masking/overlays in those regions.

## Dramatic structure (initial 14-second prototype; refine after review)
| Time | Emotional beat | Visual behavior |
| --- | --- | --- |
| 0-2.5 s | Expectation | Near-darkness, a few faint copper pulses begin at left. |
| 2.5-5.5 s | First breakthrough, 18 Dec | Several filaments converge toward first peak; brief warm-ivory flare, not a flat flash. |
| 5.5-7 s | Suspended vulnerability | Small deceleration and afterglow; some filaments continue up-right. |
| 7-10.5 s | Restless escalation, 22 Dec | More uneven, faster pulses travel along existing ascending paths; second peak blooms in several staggered bursts. |
| 10.5-14 s | Afterglow and acceptance | Energy settles, overlays fade, camera eases to reveal approved full master. |
| 14-17 s | Stillness | No UI; image stands alone. |
| 17-19.5 s | Gentle invitation | Existing controls fade in unobtrusively. |

## Device-specific presentation
- Landscape phone: priority target. Maintain whole 2:1 image; avoid significant cropping; focus on light traveling along paths.
- Portrait phone: cinematic pan/zoom may explore left filaments, first peak, rising connection, second peak; the end MUST switch to one full 2:1 master image fitted to screen width. No simultaneous zoomed camera layer behind it. Text fully visible.
- Desktop: whole image, subtler camera movement and glints; avoid filling ultrawide screens by stretching.
- Honor `prefers-reduced-motion`: skip camera and particle effects, show full image and controls immediately.

## Interaction and sound
- Begin starts animation; optional fullscreen failure must not block it. Keep `[hidden]{display:none!important}`.
- No autoplay audio, no embedded preview player. Spotify remains an external link.
- Replay restarts only animation. Download gives exact master.
- Controls should remain below the artwork, muted, and appear after the quiet pause; portrait uses two rows.

## Engineering architecture
- Keep a single timing/config module (`animation-config.js` or equivalent) with durations, normalized path data, and visual intensities.
- Implement SVG tracing as a separate overlay module. Use `requestAnimationFrame` only where needed; stop on completion, pause when hidden, cap device pixel ratio for Canvas, and avoid excessive particles.
- Do not rewrite the current layout, full-screen behavior, CSS ending, or controls while implementing effects.
- Prefer incremental commits and a visible debug mode showing SVG path alignment. Disable debug in final mode.

## Acceptance criteria
1. Full master is identical at finish; no duplicated image, clipping, or unreadable subtitle on portrait.
2. A viewer can distinguish first and second moments by rhythm and character, not only brightness.
3. At least three filaments visibly carry light from the first peak up/right toward the second; they follow the actual image.
4. No strobing, aggressive flashing, or large GPU spikes; test desktop and real portrait/landscape phones.
5. All controls work, remain accessible by keyboard/touch, and do not distract during the 3-second stillness.
6. Reduced-motion mode works and all effects fail gracefully.

## Iteration order
1. Save current working project as baseline (Git commit/tag); capture screenshots in three layouts.
2. Build only 3-5 aligned SVG paths with debug guides; do not yet add particles.
3. Animate light traveling on these paths with the two distinct beats; review on landscape phone.
4. Add localized peak flares and delicate afterglow; check no third peak.
5. Add sparse Canvas glints only if SVG alone is insufficient.
6. Tune portrait camera and final full-image transition, then desktop.
7. Performance/accessibility checks, then remove debug overlays.

Stop after each numbered implementation stage for human review rather than attempting the whole effect in one large change.
