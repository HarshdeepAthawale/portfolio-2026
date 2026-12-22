/**
 * Project posters: a project's screen in a device, on its own background, with its name
 * and a line about it. ProjectPoster draws them live: on /work (once a project in
 * projects.ts names its poster) and in the sandbox, where their layers follow the cursor,
 * and at full size on /dev/poster/<slug> (dev only), which scripts/render-posters.mjs saves
 * as an image (public/images/posters/<slug>.jpg) for anywhere a picture is needed.
 *
 * To make one: drop the screenshot(s) in src/assets/posters/, add an entry here, run
 * `pnpm dev`, check /dev/poster/<slug> (try ?bg=…&title=… to experiment), then
 * `node scripts/render-posters.mjs`.
 */

// With the extension, so scripts/render-posters.mjs can load this file in Node too
import { crateColours } from './crates.ts';

export type PosterDevice = 'iphone' | 'macbook' | 'both';

/**
 * How the devices are shown: `flat` stands them up straight and centred under the words;
 * `tilted` leans a big, coloured phone into the poster in 3D, its side catching the light,
 * casting a shadow on a bright wall, with the words small in a corner (or none at all);
 * `studio` stands that phone on the floor of a bright room, leaning back against the wall,
 * lit from the upper left: its shadow falls on the wall to its right and runs on across
 * the floor, like a product photo. In the studio, `background` is the wall's colour
 */
export type PosterLook = 'flat' | 'tilted' | 'studio';

export interface PosterConfig {
  /** The project's slug in projects.ts; also the poster's file name */
  slug: string;
  /** Large, at the top */
  title: string;
  /** A short line over the title */
  eyebrow?: string;
  /** A line under the title */
  tagline?: string;
  /**
   * Any CSS background: a colour, gradient, or url(...). In the studio it's the wall's
   * colour: one of the crates' (crateColours), so the posters match the homepage
   */
  background: string;
  /** Text colour; defaults to near-white. In the studio, the label's ink: black on light walls, cream on dark */
  ink?: string;
  /** Which device(s) hold the screen */
  device: PosterDevice;
  /** Phone screenshot, a file in src/assets/posters/ (portrait, any iPhone size) */
  phone?: string;
  /**
   * Laptop screenshot, a file in src/assets/posters/ (landscape, about 16:10): the web
   * page, shown in a browser window on the MacBook's screen. With `os: 'windows'`, a
   * screenshot of one app's window instead, any size, which is shown open on a Windows desktop
   */
  laptop?: string;
  /** MacBook: the address in the browser's bar (a domain), when the site has a public one */
  site?: string;
  /**
   * The laptop: a MacBook Pro (the default), or `windows`, a Windows laptop: no notch, a
   * graphite body, and the screen a Windows desktop with the app's window open on it
   */
  os?: 'macos' | 'windows';
  /** `flat` (the default), `tilted` or `studio` */
  look?: PosterLook;
  /** Tilted and studio: the phone's body colour (a coloured aluminium frame); defaults to graphite */
  frame?: string;
  /** Tilted: how far the phone turns in the poster's plane, in degrees (default 10) */
  angle?: number;
  /** Set to false for no words at all, only the device */
  text?: boolean;
  /** Studio: the label's specs, as [name, value], a few short ones */
  specs?: [string, string][];
  /** Studio: where its source is available, e.g. 'GitHub' (printed "Source available, on GitHub") */
  source?: string;
  /**
   * Studio: which way the shadows turn from the wall's hue. 1 (the default) turns them
   * towards red, as in a real warm room; 0 keeps the wall's own hue, for cool walls (sage,
   * sky, lilac), where turning goes muddy
   */
  shadeTurn?: number;
}

export const posters: PosterConfig[] = [
  {
    slug: 'security-harness',
    title: 'Security Harness',
    eyebrow: 'Bug-hunting harness',
    tagline: "Never reports a bug it hasn't reproduced.",
    background: crateColours.work,
    ink: '#141414',
    device: 'macbook',
    laptop: 'security-harness-laptop.png',
    site: 'github.com',
    look: 'studio',
    frame: '#c3c6cb',
    specs: [
      ['Year', '2026'],
      ['Endpoints', '44'],
      ['Tests', '400+'],
    ],
    source: 'GitHub',
  },
  {
    slug: 'behavior-dna',
    title: 'Behavior DNA',
    eyebrow: 'Behavioral authentication',
    tagline: 'Proves who you are, not what you know.',
    background: crateColours.stack,
    ink: '#141414',
    device: 'macbook',
    laptop: 'behavior-dna-laptop.png',
    site: 'frontend-one-xi-76.vercel.app',
    look: 'studio',
    frame: '#c3c6cb',
    specs: [
      ['Year', '2026'],
      ['Signals', '40+'],
      ['Decision', '<80 ms'],
    ],
    source: 'GitHub',
  },
  {
    slug: 'deepfake-detection',
    title: 'Deepfake Detection',
    eyebrow: 'Media authenticity',
    tagline: 'Four agents, one explainable verdict.',
    background: crateColours.dev,
    ink: '#f8edd9',
    device: 'macbook',
    laptop: 'deepfake-detection-laptop.jpg',
    look: 'studio',
    frame: '#c3c6cb',
    shadeTurn: 0,
    specs: [
      ['Year', '2026'],
      ['Dataset', 'FF++'],
      ['Samples', '7,000+'],
    ],
    source: 'GitHub',
  },
  {
    slug: 'ai-waf-pipeline',
    title: 'Transformer WAF',
    eyebrow: 'AI web application firewall',
    tagline: '96% detection, against 46% for ModSecurity.',
    background: crateColours.ai,
    ink: '#f8edd9',
    device: 'macbook',
    laptop: 'ai-waf-pipeline-laptop.jpg',
    look: 'studio',
    frame: '#c3c6cb',
    shadeTurn: 0,
    specs: [
      ['Year', '2026'],
      ['Model', 'DistilBERT'],
      ['Accuracy', '97.5%'],
    ],
    source: 'GitHub',
  },
];

/**
 * The title's size for its length: 132px for a short name like "Seen", smaller for long
 * ones, so it always fits across the poster ("Convencionados" comes out at 85px)
 */
export const posterTitleSize = (title: string) => Math.round(Math.max(64, Math.min(132, (132 * 9) / Math.max(title.length, 1))));


/** The poster size, in CSS pixels: 4:5, saved at this size */
export const POSTER_SIZE = { width: 1080, height: 1350 };
