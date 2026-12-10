# Model Reference and Cost Grid

**Date:** 2026-12-09
**Visibility:** INTERNAL.
**Basis:** post-2027-01-01 Developer API prices unless noted. Reference call: 4,000 input and 1,000 output tokens. Credits shown at markup 4.0. All figures come from the research reports and a 2026-12-09 web check. Verify before use.

## 1. Text and reasoning models

| Model | Input / Output per 1M | Cost per call | Multiple of 3.5 Flash-Lite | Credits | Status |
|---|---|---|---|---|---|
| 3.5 Flash-Lite | $0.30 / $2.50 | $0.0037 | 1.0x | 2 | Input listed by Google; output from trackers |
| 3.1 Flash-Lite | $0.25 / $1.50 | $0.0025 | 0.7x | 1 | Unverified. Retires 2027-05-07 |
| 3.5 Flash | $1.50 / $9.00 | $0.0150 | 4.1x | 6 | Third-party price only |
| 3.6 Flash | $1.50 / $7.50 | $0.0135 | 3.6x | 6 | Reported Vertex retirement 2027-01-28 |
| 3.7 Flash | $1.50 / $7.50 | $0.0135 | 3.6x | 6 | Routes to 3.8 on Developer API. Reported Vertex retirement 2027-01-28 |
| 3.8 Flash | $1.50 / $7.50 | $0.0135 | 3.6x | 6 | Price doubled from intro on 2027-01-01 |
| 3.9 Flash | none | n/a | n/a | n/a | No official model found |
| 4 Hydrogen | $1.50 / $7.50 (cache read $0.075) | $0.0135 | 3.6x | 6 | Free tier allowed. Minimal thinking unsupported |
| 4 Neon | $3.00 / $15.00 (cache read $0.15) | $0.0270 | 7.3x | 11 | Paid tier only |
| 4 Carbon | $4.00 / $20.00 (cache read $0.20) | $0.0360 | 9.7x | 15 | Paid tier only. Not exposed to users |
| 4 Argon | $4.00 / $20.00 | n/a | n/a | n/a | Deprecated 2026-12-15 and routes to Carbon |
| 3.1 Pro Preview | $2.00 / $12.00 up to 200k tokens | $0.0200 | 5.4x | 8 | Preview. Developer API price unverified |

Input-price multiples against 3.5 Flash-Lite: 3.5 Flash 5x, 3.6 to 3.8 Flash 5x, Hydrogen 5x, Neon 10x, Carbon 13.3x. Output multiples: 3.6x, 3x, 3x, 6x, 8x.

## 2. Specialist models (credits at 4.0)

| Use | Unit price | Credits | Status |
|---|---|---|---|
| Image, Flash-Lite image, 1K | $0.034 | 14 | Vertex price. Developer API unverified |
| Image, Flash, 0.5K / 1K / 2K / 4K | $0.045 / $0.067 / $0.101 / $0.151 | 18 / 27 / 41 / 61 | Vertex price |
| Image, Pro, 1K-2K / 4K | $0.134 / $0.24 | 54 / 96 | Vertex price |
| Transcription, 3.5 Transcribe | $0.005 per minute | 2 per minute | Reported |
| TTS, 3.8 Flash-Lite | about $0.018 per minute after the January change | 8 per minute | Estimate from reported $12 per 1M audio tokens |
| Search grounding | $0.014 per query after a shared 5,000 per month | 6 per query | Reported |
| Embeddings, decision-1, video generation, live | none verified | UNPRICED | Blocked from hosted credits until priced |

## 3. Worked examples (credits at 4.0)

- Tag generation plus ranking on 3.5 Flash-Lite: about 3 credits grouped.
- Deep Audit on Neon, 50k in and 8k out: typical $0.286 or 115 credits. Low $0.127 or 51. High $0.763 or 306.

## 4. Recommended model updates

1. Image route: `gemini-3.1-flash-image-preview` is reported shut down (2026-06-25). Move to `gemini-3.1-flash-image` or `gemini-nano-banana-2.1` after a probe.
2. Text and fast text: move off `gemini-3.1-flash-lite` (retires 2027-05-07) to `gemini-3.5-flash-lite`.
3. Thinking and analysis: replace the forced `gemini-3.1-pro-preview` default with Hydrogen (Expert) and Neon (Genius) after evaluation.
4. Delete `gemini-3.1-pro` if no such ID exists. Keep only verified IDs.
5. Video and audio: replace `gemini-3-flash-preview` with `gemini-3.5-transcribe` for speech, Hydrogen or Flash-Lite for media analysis, and `gemini-omni-1.2-flash` for video generation.
6. TTS: `gemini-3.8-flash-lite-tts` or `gemini-3.8-flash-tts`. Never `gemini-3.1-flash-tts-preview`.
7. Do not target 3.6 or 3.7 Flash (reported Vertex retirement 2027-01-28).
8. Pin concrete IDs. Remove 1.5, 2.0, and 2.5 aliases (2.5 reroutes silently since 2026-12-01).
9. Omit temperature, topP, and topK on 3.6+ and Gemini 4. Check `thinkingLevel` values per model (minimal is unsupported on Hydrogen, Neon, and Carbon).
10. `@google/genai` is 1.46.0. Whether the Interactions API needs 3.8.0 is unconfirmed on npm. Verify first. The 3.x line needs Node 22 and defaults to API v1.
