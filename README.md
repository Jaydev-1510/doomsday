<div align="center">

![logo](/public/favicon.png)

# DOOMSDAY

**An unofficial fan site for _Avengers: Doomsday_.**
Dark, green and a little bit dangerous. Doom is coming!

[**See it live**](https://jaydev-1510.github.io/doomsday/)
</div>

---

## Tech Stack

Only astro JS-TS and TW css hosted on cloudflare. Simple af.

## Run it

```bash
bun install
bun run dev
```

Build for production with `npm run build`.

## Make it yours

| What                          | Where                                                                 |
| ----------------------------- | --------------------------------------------------------------------- |
| Release date                  | `target` prop in `src/pages/index.astro`                              |
| Stats                         | `stats` array in `src/pages/index.astro`                              |
| Teams, taglines, cast, colors | `src/data/teams.ts`                                                   |
| Team logos                    | `src/assets/logos/` (any SVG works, its shape becomes the shine mask) |
| Trailer                       | `PUBLIC_TRAILER_ID` in `.env` (YouTube ID, see `.env.example`)        |
| Tick sound                    | `public/sounds/clock-tick.mp3`                                        |
| Site URL                      | `site` in `astro.config.mjs`                                          |

## Structure

```
src/
├─ components/   Nav, Countdown, StatsStrip, Teams
├─ data/         teams
├─ lib/          ts modules
├─ layouts/      base.astro
├─ pages/        index.astro
└─ assets/       images, logos
```

## Easter egg

There's no easter egg here. Probably.

## License

This project is licensed under MIT License.

## Disclaimer

Unofficial fan project, not affiliated with Marvel or Disney. All characters, names and logos belong to their respective owners. Not for commercial use.
