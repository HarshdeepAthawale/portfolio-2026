# harshdeepathawale.in

My personal site: a night sky with clouds, a short intro, my work, and a scrapbook that holds the rest (who I am, the bugs I've found, where I've worked, what I've built, hackathons and badges, writing, films and music).

It's built with Astro, React and Tailwind CSS, and served from Cloudflare.

## Run it

You need Node 23.6 or later and pnpm.

```bash
pnpm install
pnpm dev
```

The site runs at http://localhost:4321. Before deploying, run `pnpm check` for the types and `pnpm build` for the build.

## Deploy

```bash
pnpm build && pnpm exec wrangler deploy
```

This publishes `dist/` to the `harshdeepathawale` Cloudflare worker, on harshdeepathawale.in and www.harshdeepathawale.in (`wrangler.jsonc`). The visit counter and Spotify workers are in `serverless/`; their addresses go in `.env` as `PUBLIC_VISITORS_URL` and `PUBLIC_SPOTIFY_URL`.

## Licence

The code is under the MIT licence: see [`LICENSE`](LICENSE). The words and photos here are mine. Fonts keep their own licences, in `public/fonts/`. Brand names and logos belong to their owners.
