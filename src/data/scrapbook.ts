/**
 * The scrapbook (/scrapbook): everything on this site in one book, stuck in by chapter (who I
 * am, my work, what I use, what I watch, and the rest), with the paper bits a scrapbook
 * collects around it (tape, tickets, notes, stickers). Scrapbook shows it as a notebook
 * whose pages turn.
 *
 * A chapter is one spread or more. A spread's title and a line under it head its left page
 * (and the right page can have its own); its things
 * fill both pages. A thing's place is in percent of the page's width, for x, y and its width
 * alike (a page is 143 of those tall). Things later in a list lie on top of earlier ones.
 *
 * The book shows small copies of the pictures, made by scripts/render-scrapbook.mjs, which
 * also measures their shapes (scrapbook-images.json). After adding a picture, run:
 *
 *   node scripts/render-scrapbook.mjs
 *
 * A picture's src is under public/ when it starts with a slash, else from the project's root
 * (the work page's photographs, in src/assets). This file is read by that script with Node's
 * own TypeScript support, so it imports nothing. Every word in the book is written by hand
 * (Reenie Beanie and Permanent Marker). Brand logos come in as stickers (data/brands.ts).
 */

/** Where a thing sits on its page, and where it leads when it's clicked */
interface Placed {
  page: 'left' | 'right';
  x: number;
  y: number;
  /** Width, in percent of the page's width; for a label or a stamp, the size of its words */
  w: number;
  /** Degrees, a few either way */
  tilt: number;
  /** A page on this site, or another site: clicking it goes there instead of turning */
  href?: string;
}

/**
 * How a picture is stuck in. print: a photo with a white border, taped on. polaroid: a white
 * frame with a wide foot, its label written on it. stamp: a postage stamp, perforated.
 * torn: torn out of a magazine. cutout: an object with its background removed. plain: a
 * cover or poster, no border, taped at a corner. sticker: a sticker, flat on the paper. button:
 * a pin badge. ink: a rubber stamp's print, in ink on the page.
 */
export type ScrapbookKind = 'print' | 'polaroid' | 'stamp' | 'torn' | 'cutout' | 'plain' | 'sticker' | 'button' | 'ink';

export interface ScrapbookPicture extends Placed {
  type: 'picture';
  /** Unique in the book; also the name of its small copy (public/images/scrapbook/<id>.webp) */
  id: string;
  src: string;
  /** Its name, read by screen readers */
  title: string;
  /** More about it, read with its name by screen readers */
  note?: string;
  kind: ScrapbookKind;
  /** A few words written next to it on the page (on a polaroid, on its foot) */
  label?: string;
  /**
   * Where the label goes: under the picture, ending at its right edge (when not set), from
   * its left edge or in its middle; or over it, the same three ways (`top-left`, `top`,
   * `top-right`). To keep clear of a picture that overlaps it.
   */
  labelAt?: 'left' | 'center' | 'top-left' | 'top' | 'top-right';
  /** The label moved from there, across and down, in the page's units (as x and y) */
  labelX?: number;
  labelY?: number;
  /**
   * How a print or a cover is held down, when not by its own strip of tape: `corners`, a strip
   * across each top corner; `none`, by nothing of its own (a strip of tape in the list
   * after it does it)
   */
  fix?: 'corners' | 'none';
}

/**
 * How a thing's words are set, when not as its kind usually is. In them, words may be marked:
 * **highlighted**, __underlined__, !!gone over in heavier ink!!, ~~crossed out~~, ((ringed))
 * or [a link](https://example.com)
 */
interface Worded {
  /** hand: the handwriting. marker: the titles' felt-tip. typed: a typewriter. print: the site's own font */
  font?: 'hand' | 'marker' | 'typed' | 'print';
  align?: 'left' | 'center' | 'right';
  /** The highlighter's colour (yellow when not set) */
  highlight?: string;
}

/** plain: masking tape. grid: see-through tape printed with squares. hazard: black and yellow
 * stripes. ruler: a tape measure's marks */
export type ScrapbookPattern = 'plain' | 'grid' | 'hazard' | 'ruler';

/** A strip of paper tape */
export interface ScrapbookTape extends Placed {
  type: 'tape';
  pattern: ScrapbookPattern;
  color: string;
}

/** A ticket: its title, a line or two, and a stub with a barcode */
export interface ScrapbookTicket extends Placed {
  type: 'ticket';
  title: string;
  lines: string[];
  color: string;
}

/** A till receipt, a list of lines and a total */
export interface ScrapbookReceipt extends Placed, Worded {
  type: 'receipt';
  title: string;
  lines: string[];
  total?: string;
  /** The words' size, in percent of the page's width: when not set, they grow with its width */
  size?: number;
}

/** A luggage tag on a string */
export interface ScrapbookTag extends Placed {
  type: 'tag';
  text: string;
  color: string;
}

/** A strip of label, a few words on it */
export interface ScrapbookLabel extends Placed, Worded {
  type: 'label';
  text: string;
  color: string;
  /** The words' size, in percent of the page's width: when not set, they grow with its width */
  size?: number;
}

/** A sticky note; its words, or a list of boxes to tick */
export interface ScrapbookNote extends Placed, Worded {
  type: 'note';
  /** A heading over the words: the writing gets smaller, and a list loses its boxes */
  title?: string;
  text?: string;
  list?: string[];
  color: string;
  /** The writing's size, for more words than the note's own size fits */
  size?: number;
  /** The room between lines, in lines (1.05 when not set) */
  spacing?: number;
}

/**
 * Doodles a developer draws in the margin of a maths notebook: sums, pi, an integral, a
 * square root, infinity, axes with a curve, a compass circle, a right triangle, a cube,
 * braces, a code tag, an arrow, a star, a bolt, a tick
 */
export type ScrapbookShape =
  | 'sigma'
  | 'pi'
  | 'integral'
  | 'sqrt'
  | 'infinity'
  | 'axes'
  | 'circle'
  | 'triangle'
  | 'cube'
  | 'braces'
  | 'code'
  | 'arrow'
  | 'star'
  | 'bolt'
  | 'check'
  | 'cross'
  // Wide lines, to divide a page: drawn on a box wider than tall
  | 'squiggle'
  | 'coil'
  | 'soundwave';

/** A doodle drawn on the page in pen or pencil: its colour is the ink's */
export interface ScrapbookDoodle extends Placed {
  type: 'doodle';
  shape: ScrapbookShape;
  color: string;
}

/**
 * A patch filled in with a marker, as in a sketchbook: strokes side by side, uneven at their
 * ends and darker where they overlap. Put before a picture in the list, it's a ground of
 * colour behind it.
 */
export interface ScrapbookMarker extends Placed {
  type: 'marker';
  color: string;
  /** How tall it is for its width (1 when not set) */
  ratio?: number;
  /** How many strokes (9 when not set), and which way they run (down when not set) */
  strokes?: number;
  across?: boolean;
  /** Picks the strokes' unevenness: the same number draws the same patch */
  seed?: number;
}

/**
 * A small drawing in marker and pencil, as in a sketchbook: pencil lines to set it out, a
 * marker fill, then its outline in ink.
 */
export interface ScrapbookDrawing extends Placed {
  type: 'drawing';
  shape: 'skateboard';
  /** The marker's colour, and a second for its details */
  color: string;
  accent: string;
}

/**
 * A disc, after the circles on a poster (Japanese Wine Day, by E. Richter): rings of flat
 * colour round a dot, outside in, now and then on a square of colour
 */
export interface ScrapbookDisc extends Placed {
  type: 'disc';
  rings: string[];
  square?: string;
}

/**
 * A brand's logo as a die-cut sticker, in the brand's colour: `brand` is a key in
 * data/brands.ts or a Simple Icons slug, `name` what screen readers say
 */
export interface ScrapbookLogo extends Placed {
  type: 'logo';
  brand: string;
  name: string;
  /**
   * What kind of sticker: a disc (when not set), a rounded square, the mark alone cut
   * round its edge, or a rubber stamp in the brand's ink
   */
  look?: 'round' | 'square' | 'cut' | 'stamp';
}

/** A rubber stamp, in ink */
export interface ScrapbookMark extends Placed {
  type: 'mark';
  text: string;
  color: string;
}

/**
 * Words written on the page: a heading in marker over them, if it has one. Without a y they flow
 * under the spread's title, one under another, on its left page (x, w and tilt unused)
 */
export interface ScrapbookText extends Omit<Placed, 'y'>, Worded {
  type: 'text';
  y?: number;
  heading?: string;
  /** (none for a heading on its own) */
  text?: string;
  /** The words' size, in percent of the page's width (6 when not set) */
  size?: number;
  /** The room between lines, in lines (1.08 when not set) */
  spacing?: number;
  /** Written lighter, for a note in the margin */
  quiet?: boolean;
  /** Its ink, when not the usual pen's */
  color?: string;
  /** Under a title: the room above it, in percent of the page's width, to leave space for stickers */
  gap?: number;
}

/**
 * The latest films, shows or games, read from Seen when the page comes near, as posters
 * taped in a grid of `cols` columns
 */
export interface ScrapbookLive extends Placed {
  type: 'live';
  feed: 'movie' | 'tv' | 'game';
  count: number;
  cols: number;
  heading?: string;
  /** Whether each poster has its title written under it (it has, when not set) */
  titles?: boolean;
}

export type ScrapbookItem =
  | ScrapbookPicture
  | ScrapbookTape
  | ScrapbookTicket
  | ScrapbookReceipt
  | ScrapbookTag
  | ScrapbookLabel
  | ScrapbookNote
  | ScrapbookDoodle
  | ScrapbookMarker
  | ScrapbookDrawing
  | ScrapbookDisc
  | ScrapbookMark
  | ScrapbookLogo
  | ScrapbookText
  | ScrapbookLive;

/** One spread: its slug, the heading of its left page, its things */
export interface ScrapbookSpread {
  slug: string;
  title: string;
  /** Written by hand under the title; also the page's description */
  subtitle: string;
  /** Whether the left page carries on the part before it rather than starting one: it says
      so in a line, not a title */
  continued?: boolean;
  /** How far the left page's heading is moved from its place, in page units (the scrapbook
      editor sets it when the heading is dragged); the right page's is in `right` */
  titleAt?: { x: number; y: number };
  /** The right page's own title, when it's about something else than the left; `continued`
      when it carries on the left's part */
  /** slug: the right page's own name in the address (#scrapbook/<slug>), for a link to it
      alone: on a phone it opens on that page rather than on the left one */
  right?: { title: string; subtitle?: string; continued?: boolean; slug?: string; titleAt?: { x: number; y: number } };
  items: ScrapbookItem[];
}

export interface ScrapbookChapter {
  slug: string;
  /** Its name in the index */
  title: string;
  /** Its index tab, sticking out of the book's edge: a word or two and a colour (none: no tab) */
  tab?: { label: string; color: string };
  spreads: ScrapbookSpread[];
}

export interface ScrapbookVolume {
  /** In the heading of the first page */
  name: string;
  /** The label on the cover: a name in marker, a note in felt-tip under it ("scrapbook",
      "the long version" when not set) */
  label?: { name: string; note: string } | false;
  /** The colour of the cover */
  cover: string;
  /** When it was last added to, for the tag on the first page */
  updated: string;
  chapters: ScrapbookChapter[];
  /** More things stuck on the cover, the contents, the first page and the last */
  extras: { cover: ScrapbookItem[]; contents: ScrapbookItem[]; intro: ScrapbookItem[];  };
}

// The colours the paper bits come in: a poster's set (Japanese Wine Day, by E. Richter),
// full and flat, with kraft and cream for plain paper
// (They are also the editor's swatches, read from this file by scripts/scrapbook-editor/save.mjs,
// so a colour can be listed here before anything in the book uses it)
// The index tabs, and each chapter's cardstock with them, take the website's own hues (the
// --hue-* and --ink-* tokens in global.css); the last three are those hues mixed, for ten
const TAB = {
  yellow: '#f5c42c',
  orange: '#f26a1b',
  aluminium: '#b8bcbe',
  red: '#e2332a',
  cobalt: '#2453d6',
  green: '#86d63e',
  cream: '#eee8da',
  sand: '#f1d88c',
  oxblood: '#862621',
  pink: '#f2a7b9',
};
const RED = '#db1c1c';
const BLUE = '#185ba5';
const SKY = '#4597c9';
const GREEN = '#178437';
const TEAL = '#28a384';
const YELLOW = '#ead256';
const ORANGE = '#e26c19';
const BROWN = '#672b18';
const GREY = '#989596';
const KRAFT = '#d8b88a';
const CREAM = '#f3ead2';
const INK = '#171717';
// Masking tape, and the inks the doodles are drawn in: a red pen, a pencil
const MASKING = '#e6d6a6';
const RED_PEN = '#c8382c';
const PENCIL = '#55565a';


// The stickers that are a rubber stamp's print: lines of ink with the paper showing through
const INKED = new Set<string>([]);

/**
 * A sticker, cut out with a see-through background (src/assets/scrapbook/stickers/<id>.png),
 * or a rubber stamp's print, pressed on the page in ink
 */
const sticker = (id: string, title: string, at: Placed): ScrapbookPicture => ({
  type: 'picture',
  id: `sticker-${id}`,
  src: `src/assets/scrapbook/stickers/${id}.png`,
  title,
  kind: INKED.has(id) ? 'ink' : 'cutout',
  ...at,
});

const S = 'src/assets/scrapbook/';
const P = 'src/assets/posters/';
const MEDIUM = 'https://medium.com/@harshdeepathawale';

export const scrapbook: ScrapbookVolume = {
  name: 'things I break',
  // Black, like a pocket notebook: a deep black card, its sheen and grain keep it apart from the sky
  cover: '#0f0f0f',
  updated: 'Dec 2026',
  chapters: [
    {
      slug: 'whoami',
      title: 'whoami',
      tab: { label: 'whoami', color: TAB.yellow },
      spreads: [
        {
          slug: 'whoami',
          title: 'whoami',
          subtitle: 'a security researcher from Nagpur',
          right: { title: 'Education', subtitle: 'and a few numbers' },
          items: [
            { type: 'text', text: "It started with a question that wouldn't leave me alone: how does software actually __break__?", page: 'left', x: 0, w: 0, tilt: 0, size: 5.6 },
            { type: 'text', text: "Late nights on !!TryHackMe!! labs and disclosed reports taught me to think like an attacker. Then came **bug bounty**: real programs, real impact.", page: 'left', x: 0, w: 0, tilt: 0, size: 5.6 },
            { type: 'text', text: "Finding the bugs is what taught me to __build the defenses__. Reproducible, honestly scoped, and written so the defender can fix it the same day.", page: 'left', x: 0, w: 0, tilt: 0, size: 5.6 },

            { type: 'picture', id: 'me-metaverse', src: `${S}me-metaverse.jpg`, title: 'Me, laughing at something off camera', kind: 'print', page: 'right', x: 8.5, y: 30, w: 38, tilt: -3, fix: 'none' },
            { type: 'tape', pattern: 'plain', color: YELLOW, page: 'right', x: 16, y: 27, w: 22, tilt: -8 },
            { type: 'picture', id: 'thapar', src: `${S}thapar.png`, title: 'Thapar Institute of Engineering & Technology', kind: 'sticker', page: 'right', x: 78, y: 22, w: 14, tilt: 8 },
            { type: 'text', text: "!!B.E. Computer Engineering!!, Thapar Institute, 2024 – 2028", page: 'right', x: 52, y: 47, w: 42, tilt: 1, size: 5.4 },
            { type: 'text', text: "**Top 1%** worldwide on TryHackMe, a __300+ day__ streak, 230+ labs", page: 'right', x: 52, y: 74, w: 42, tilt: -1, size: 5.4 },
            { type: 'picture', id: 'thm-streak', src: `${S}thm-streak.png`, title: 'TryHackMe: a 300-day streak', kind: 'print', page: 'right', x: 9, y: 106, w: 52, tilt: 2, fix: 'corners' },
            { type: 'mark', text: 'CSE @ TIET', color: RED, page: 'right', x: 66, y: 114, w: 7, tilt: -8 },
          ],
        },
        {
          slug: 'findings',
          title: 'Findings',
          subtitle: "the bugs I'm proudest of",
          right: { title: 'Tech stack', subtitle: 'what I break and build with' },
          items: [
            { type: 'receipt', title: 'reported', lines: ['Red Bull, GraphQL PII, !!CVSS 9.1!!', 'Netflix, auth bypass, !!CVSS 8.6!!', 'Coca-Cola, 892 employees\' PII', '+ write access to prod DB', 'Anduril, subdomain takeover, 8.2', 'NVIDIA, subdomain takeover, 7.5', 'Superdrug, health data IDOR, 8.6'], total: '35+ reports', page: 'left', x: 5.5, y: 28, w: 62, tilt: -2, size: 4.4, href: '/findings/' },
            { type: 'text', text: '__read the write-ups__ →, or tap a logo up there', color: RED_PEN, page: 'left', x: 7, y: 88, w: 60, tilt: -2, size: 5.4, href: '/findings/' },
            { type: 'logo', brand: 'redbull', name: 'Red Bull', look: 'round', page: 'left', x: 72, y: 30, w: 14, tilt: 6, href: '/findings/red-bull-graphql-pii/' },
            { type: 'logo', brand: 'netflix', name: 'Netflix', look: 'square', page: 'left', x: 80, y: 47, w: 12, tilt: -5, href: '/findings/netflix-auth-bypass/' },
            { type: 'logo', brand: 'nvidia', name: 'NVIDIA', look: 'cut', page: 'left', x: 71, y: 61, w: 13, tilt: 4, href: '/findings/nvidia-dangling-dns/' },
            { type: 'logo', brand: 'cocacola', name: 'Coca-Cola', look: 'stamp', page: 'left', x: 80, y: 76, w: 13, tilt: -7, href: '/findings/coca-cola-unauthenticated-api/' },
            { type: 'picture', id: 'adobe', src: `${S}adobe.png`, title: 'Adobe', kind: 'sticker', page: 'left', x: 8, y: 108, w: 13, tilt: -6 },
            { type: 'picture', id: 'anduril', src: `${S}anduril.png`, title: 'Anduril', kind: 'sticker', page: 'left', x: 23, y: 112, w: 13, tilt: 5, href: '/findings/anduril-subdomain-takeover/' },
            { type: 'picture', id: 'flipkart', src: `${S}flipkart.png`, title: 'Flipkart', kind: 'sticker', page: 'left', x: 38, y: 107, w: 13, tilt: -3 },
            { type: 'note', text: 'the bug is usually sitting in __plain sight__', color: TAB.yellow, page: 'left', x: 60, y: 98, w: 32, tilt: 4 },

            { type: 'text', heading: 'offense', text: '!!Burp Suite!!, Nmap, Metasploit, sqlmap, Nuclei, OWASP ZAP', page: 'right', x: 0, w: 0, tilt: 0, size: 5.2 },
            { type: 'text', heading: 'mobile', text: 'MobSF, !!Frida!!, JADX, Wireshark', page: 'right', x: 0, w: 0, tilt: 0, size: 5.2, gap: 5 },
            { type: 'text', heading: 'code', text: '!!Python!!, Bash, C++, TypeScript', page: 'right', x: 0, w: 0, tilt: 0, size: 5.2, gap: 5 },
            { type: 'text', heading: 'ML', text: 'PyTorch, DistilBERT, FastAPI, XGBoost', page: 'right', x: 0, w: 0, tilt: 0, size: 5.2, gap: 5 },
            { type: 'text', heading: 'infra', text: 'Docker, Linux, Git, PostgreSQL, CI/CD', page: 'right', x: 0, w: 0, tilt: 0, size: 5.2, gap: 5 },
            { type: 'logo', brand: 'burpsuite', name: 'Burp Suite', look: 'round', page: 'right', x: 8, y: 124, w: 8, tilt: -4 },
            { type: 'logo', brand: 'kalilinux', name: 'Kali Linux', look: 'square', page: 'right', x: 18, y: 124, w: 8, tilt: 5 },
            { type: 'logo', brand: 'python', name: 'Python', look: 'cut', page: 'right', x: 28, y: 124, w: 8, tilt: -6 },
            { type: 'logo', brand: 'pytorch', name: 'PyTorch', look: 'round', page: 'right', x: 38, y: 124, w: 8, tilt: 6 },
            { type: 'logo', brand: 'docker', name: 'Docker', look: 'cut', page: 'right', x: 48, y: 124, w: 8, tilt: -4 },
            { type: 'logo', brand: 'wireshark', name: 'Wireshark', look: 'stamp', page: 'right', x: 58, y: 124, w: 8, tilt: 5 },
            { type: 'logo', brand: 'owasp', name: 'OWASP', look: 'square', page: 'right', x: 68, y: 124, w: 8, tilt: -5 },
          ],
        },
      ],
    },
    {
      slug: 'work',
      title: 'work',
      tab: { label: 'work', color: TAB.orange },
      spreads: [
        {
          slug: 'work',
          title: 'Work',
          subtitle: 'where I hunt, and build',
          right: { title: 'HackerOne', subtitle: 'Security Researcher, Dec 2025 – now' },
          items: [
            { type: 'receipt', title: 'so far', lines: ['HackerOne, 2025 – now', 'Iris Intelligence, 2026', 'GDG TIET, 2025 – now'], page: 'left', x: 6, y: 28, w: 62, tilt: -2, size: 5 },
            { type: 'picture', id: 'hackerone', src: `${S}hackerone.jpg`, title: 'HackerOne', kind: 'stamp', page: 'left', x: 12, y: 82, w: 30, tilt: -5 },
            { type: 'note', title: 'what I look for', list: ['IDOR & BOLA', 'auth bypass', 'subdomain takeover', 'leaked secrets'], color: TAB.pink, page: 'left', x: 56, y: 80, w: 36, tilt: 4 },
            { type: 'doodle', shape: 'bolt', color: RED_PEN, page: 'left', x: 44, y: 120, w: 10, tilt: 6 },

            { type: 'text', text: "35+ reports, from __recon__ to a working **exploit chain**. Finding the bug is the easy part: proving impact, and a report a stranger can reproduce, is the craft.", page: 'right', x: 8, y: 26, w: 84, tilt: 0, size: 5.2 },
            { type: 'picture', id: 'netflix-cover', src: `${S}netflix-cover.jpg`, title: "Hunting Netflix's Law Enforcement Portal", kind: 'print', page: 'right', x: 6, y: 68, w: 52, tilt: -3, label: 'the Netflix hunt', labelAt: 'left', href: MEDIUM },
            { type: 'receipt', title: 'programs', lines: ['Goldman Sachs', 'Adobe', 'Netflix', 'Anduril', 'Flipkart', 'Cloudflare', 'OPPO'], page: 'right', x: 62, y: 96, w: 34, tilt: 4, size: 4.4 },
          ],
        },
        {
          slug: 'iris-gdg',
          title: 'Iris Intelligence',
          subtitle: 'Security Engineer intern, Apr – Jun 2026',
          right: { title: 'GDG TIET', subtitle: 'Head of Cyber Security, 2025 – now', slug: 'gdg' },
          items: [
            { type: 'text', text: "Found and fixed !!IDOR!!, SQL injection, auth bypass and RCE across REST APIs, for a platform serving __5K+ users__.", page: 'left', x: 0, w: 0, tilt: 0, size: 5.4 },
            { type: 'text', text: "Broke **agentic AI** workflows: prompt injection, tool misuse, insecure function calling. Then put API fuzzing and authz checks in CI, on every change.", page: 'left', x: 0, w: 0, tilt: 0, size: 5.4 },
            { type: 'picture', id: 'iris', src: `${S}iris.jpg`, title: 'Iris Intelligence', kind: 'stamp', page: 'left', x: 62, y: 104, w: 26, tilt: 6 },
            { type: 'note', title: 'found', list: ['IDOR', 'SQLi', 'auth bypass', 'RCE'], color: TAB.yellow, page: 'left', x: 10, y: 100, w: 34, tilt: -4 },

            { type: 'picture', id: 'gdg-speaking', src: `${S}gdg-speaking.jpg`, title: 'Presenting the DevFest 2025 cybersecurity workshop', kind: 'print', page: 'right', x: 7, y: 27, w: 40, tilt: -3, fix: 'corners' },
            { type: 'picture', id: 'gdg-team', src: `${S}gdg-team.jpg`, title: 'The GDG TIET team', kind: 'print', page: 'right', x: 51, y: 30, w: 43, tilt: 4 },
            { type: 'picture', id: 'gdg-workshop', src: `${S}gdg-workshop.jpg`, title: 'Attendees following along at the DevFest workshop', kind: 'print', page: 'right', x: 52, y: 70, w: 40, tilt: -2, label: 'DevFest 2025, 160+ people' },
            { type: 'picture', id: 'gdg-logo', src: `${S}gdg-logo.png`, title: 'Google Developer Groups TIET', kind: 'sticker', page: 'right', x: 18, y: 86, w: 18, tilt: 8 },
            { type: 'text', text: "Leading the club's __security__ work, and a 2-hour workshop at **DevFest 2025**.", page: 'right', x: 8, y: 112, w: 84, tilt: -1, size: 5.2 },
          ],
        },
      ],
    },
    {
      slug: 'projects',
      title: 'projects',
      tab: { label: 'projects', color: TAB.red },
      spreads: [
        {
          slug: 'projects',
          title: 'Projects',
          subtitle: 'defenses that breaking things taught me',
          right: { title: 'Projects', continued: true },
          items: [
            { type: 'picture', id: 'waf-architecture', src: `${S}waf-architecture.jpg`, title: 'The transformer WAF architecture', kind: 'print', page: 'left', x: 7, y: 37, w: 37, tilt: -3, label: 'Transformer WAF', href: '/work/ai-waf-pipeline/' },
            { type: 'text', text: "**96%** detection on 675 real payloads, against __46%__ for ModSecurity", page: 'left', x: 52, y: 32, w: 42, tilt: 2, size: 5.4 },
            { type: 'doodle', shape: 'arrow', color: RED_PEN, page: 'left', x: 54, y: 66, w: 16, tilt: 160 },
            { type: 'picture', id: 'deepfake-screen', src: `${P}deepfake-detection-laptop.jpg`, title: 'Deepfake Detection: the media scanner', kind: 'print', page: 'left', x: 9, y: 92, w: 62, tilt: 2, label: 'Deepfake Detection', href: '/work/deepfake-detection/' },
            { type: 'tape', pattern: 'grid', color: SKY, page: 'left', x: 30, y: 90, w: 20, tilt: -4 },

            { type: 'picture', id: 'harness-screen', src: `${P}security-harness-laptop.png`, title: 'Security Harness on GitHub', kind: 'print', page: 'right', x: 8, y: 24, w: 64, tilt: -2, label: 'Security Harness', href: '/work/security-harness/' },
            { type: 'text', text: "it __never__ reports a bug it hasn't !!reproduced!!", page: 'right', x: 10, y: 72, w: 80, tilt: -1, size: 5.6 },
            { type: 'picture', id: 'dna-screen', src: `${P}behavior-dna-laptop.png`, title: 'Behavior DNA: Prove who you are', kind: 'print', page: 'right', x: 32, y: 90, w: 60, tilt: 3, label: 'Behavior DNA', href: '/work/behavior-dna/' },
            { type: 'note', list: ['APPROVE', 'STEP_UP', 'HARD_BLOCK'], color: TAB.green, page: 'right', x: 5, y: 98, w: 26, tilt: -6 },
          ],
        },
      ],
    },
    {
      slug: 'honors',
      title: 'honors',
      tab: { label: 'honors', color: TAB.cobalt },
      spreads: [
        {
          slug: 'honors',
          title: 'Honors',
          subtitle: 'hackathons, and a few firsts',
          right: { title: 'Judging', subtitle: 'and an Innovation Award' },
          items: [
            { type: 'picture', id: 'niohack', src: `${S}niohack.jpg`, title: 'Team INCOGNITO winning NioHack 2026', kind: 'print', page: 'left', x: 8, y: 31, w: 64, tilt: -2, label: 'NioHack 2026, 1st of 120+' },
            { type: 'picture', id: 'psb-stage', src: `${S}psb-stage.jpg`, title: 'PSB Hackathon Series 2026, national 1st runner-up', kind: 'print', page: 'left', x: 6, y: 86, w: 52, tilt: 3, label: 'PSB, national runner-up' },
            { type: 'picture', id: 'psb-cheque', src: `${S}psb-cheque.jpg`, title: 'The INR 3,00,000 prize cheque', kind: 'print', page: 'left', x: 60, y: 92, w: 34, tilt: -6 },
            { type: 'doodle', shape: 'star', color: RED_PEN, page: 'left', x: 82, y: 24, w: 10, tilt: 8 },

            { type: 'picture', id: 'cyber-ai-award', src: `${S}cyber-ai-award.jpg`, title: 'Innovation Award, Cyber AI Hackathon 2026', kind: 'print', page: 'right', x: 7, y: 27, w: 60, tilt: 2, label: 'Innovation Award' },
            { type: 'picture', id: 'sih-plaque', src: `${S}sih-plaque.jpg`, title: 'The judge plaque from Internal SIH 2026', kind: 'print', page: 'right', x: 66, y: 20, w: 29, tilt: 5 },
            { type: 'picture', id: 'sih-group', src: `${S}sih-group.jpg`, title: 'The judges at Internal Smart India Hackathon 2026', kind: 'print', page: 'right', x: 8, y: 88, w: 54, tilt: -3, label: 'SIH 2026 judge, 366 teams' },
            { type: 'receipt', title: 'wins', lines: ['NioHack, !!1st!!', 'PSB Series, !!2nd!!', 'Cyber AI, Innovation'], total: 'INR 3,00,000', page: 'right', x: 64, y: 96, w: 32, tilt: 4, size: 4.2 },
          ],
        },
        {
          slug: 'badges',
          title: 'Badges',
          subtitle: 'the Intigriti hall of fame',
          right: { title: 'Writing', subtitle: 'the long reports, on Medium', slug: 'writing' },
          items: [
            { type: 'picture', id: 'intigriti-exceptional', src: `${S}intigriti-exceptional-severity.png`, title: 'Intigriti: Exceptional severity', kind: 'sticker', page: 'left', x: 5, y: 28, w: 46, tilt: -4 },
            { type: 'picture', id: 'intigriti-critical', src: `${S}intigriti-critical-severity.png`, title: 'Intigriti: Critical severity', kind: 'sticker', page: 'left', x: 50, y: 34, w: 46, tilt: 5 },
            { type: 'picture', id: 'intigriti-medium', src: `${S}intigriti-medium-severity.png`, title: 'Intigriti: Medium severity', kind: 'sticker', page: 'left', x: 6, y: 60, w: 46, tilt: 3 },
            { type: 'picture', id: 'intigriti-first', src: `${S}intigriti-one-valid-submission.png`, title: 'Intigriti: First valid submission', kind: 'sticker', page: 'left', x: 50, y: 66, w: 46, tilt: -5 },
            { type: 'text', text: "**Exceptional** ×4, **Critical** ×3, Medium ×2, and a __first valid submission__", page: 'left', x: 8, y: 100, w: 84, tilt: -1, size: 5.4 },

            { type: 'picture', id: 'waf-ml-pipeline', src: `${S}waf-ml-pipeline.png`, title: 'The WAF machine-learning pipeline', kind: 'print', page: 'right', x: 8, y: 27, w: 66, tilt: -2, label: 'Building a transformer WAF', href: MEDIUM },
            { type: 'text', text: "and __I Spent a Day Hunting Netflix's Law Enforcement Portal__: source maps, archived JS and a hardcoded token", page: 'right', x: 8, y: 76, w: 84, tilt: 1, size: 5.2 },
            { type: 'logo', brand: 'medium', name: 'Medium', look: 'round', page: 'right', x: 70, y: 112, w: 14, tilt: 6, href: MEDIUM },
          ],
        },
      ],
    },
    {
      slug: 'media',
      title: 'films & music',
      tab: { label: 'media', color: TAB.pink },
      spreads: [
        {
          slug: 'films',
          title: 'Films',
          subtitle: 'the ones that stuck with me',
          right: { title: 'Shows', subtitle: 'on repeat' },
          items: [
            { type: 'picture', id: 'the-social-network', src: `${S}the-social-network.jpg`, title: 'The Social Network', note: 'David Fincher, 2010', kind: 'plain', page: 'left', x: 8, y: 31, w: 34, tilt: -3, label: 'The Social Network' },
            { type: 'picture', id: 'anandi-gopal', src: `${S}anandi-gopal.jpg`, title: 'Anandi Gopal', note: 'Sameer Vidwans, 2019', kind: 'plain', page: 'left', x: 56, y: 32, w: 34, tilt: 4, label: 'Anandi Gopal' },
            { type: 'picture', id: 'natsamrat', src: `${S}natsamrat.jpg`, title: 'Natsamrat', note: 'Mahesh Manjrekar, 2016', kind: 'plain', page: 'left', x: 35, y: 90, w: 30, tilt: -2, label: 'Natsamrat' },

            { type: 'picture', id: 'mr-robot', src: `${S}mr-robot.jpg`, title: 'Mr. Robot', note: 'Sam Esmail, 2015–2019', kind: 'plain', page: 'right', x: 9, y: 27, w: 38, tilt: -4, label: 'Mr. Robot' },
            { type: 'picture', id: 'suits', src: `${S}suits.jpg`, title: 'Suits', note: 'Aaron Korsh, 2011–2019', kind: 'plain', page: 'right', x: 54, y: 38, w: 38, tilt: 3, label: 'Suits' },
            { type: 'text', text: 'hello, friend.', quiet: true, page: 'right', x: 12, y: 112, w: 60, tilt: -3, size: 6 },
          ],
        },
        {
          slug: 'music',
          title: 'Music',
          subtitle: 'what I keep on repeat',
          right: { title: 'On repeat', subtitle: 'and the one song', slug: 'on-repeat' },
          items: [
            { type: 'picture', id: 'tadipaar', src: `${S}tadipaar.jpg`, title: 'Tadipaar', note: 'MC Stan', kind: 'plain', page: 'left', x: 7, y: 27, w: 40, tilt: -3, label: 'Tadipaar, MC Stan', href: 'https://open.spotify.com/album/7e8kTENVFU4Klbpxos631b' },
            { type: 'picture', id: 'jeffery', src: `${S}jeffery.jpg`, title: 'JEFFERY', note: 'Young Thug', kind: 'plain', page: 'left', x: 53, y: 33, w: 40, tilt: 4, label: 'Jeffery, Young Thug', href: 'https://open.spotify.com/album/7EpUpNUkkEGnaCvkcn1j4H' },
            { type: 'picture', id: 'hard-drive-vol-1', src: `${S}hard-drive-vol-1.jpg`, title: 'HARD DRIVE Vol. 1', note: 'Raftaar', kind: 'plain', page: 'left', x: 9, y: 82, w: 40, tilt: 2, label: 'Hard Drive Vol. 1', labelAt: 'left', href: 'https://open.spotify.com/album/1AHeeHqsxY6YxuMzHESiEv' },
            { type: 'picture', id: 'enigma-2-icon', src: `${S}enigma-2-icon.jpg`, title: 'Enigma 2 Icon', note: 'Ikka', kind: 'plain', page: 'left', x: 54, y: 88, w: 40, tilt: -4, label: 'Enigma 2 Icon, Ikka', href: 'https://open.spotify.com/album/4RcN1DikTHh26l93dBhaHB' },

            { type: 'picture', id: 'aakrosh', src: `${S}aakrosh.jpg`, title: 'Saudebazi (Encore)', note: 'Pritam and Javed Ali, from Aakrosh', kind: 'plain', page: 'right', x: 9, y: 27, w: 46, tilt: -3, label: 'Saudebazi (Encore)', href: 'https://open.spotify.com/track/1tPPINau3vBP8Q89JTn0ER' },
            { type: 'note', text: 'the one song I can play on a __loop__', color: TAB.pink, page: 'right', x: 60, y: 34, w: 32, tilt: 6 },
            { type: 'receipt', title: 'on repeat', lines: ['Tadipaar, !!MC Stan!!', 'Saudebazi (Encore), !!Javed Ali!!', 'Jeffery, !!Young Thug!!', 'Hard Drive Vol. 1, !!Raftaar!!', 'Enigma 2 Icon, !!Ikka!!'], total: '5 records', page: 'right', x: 8, y: 88, w: 62, tilt: 2, size: 4.6 },
            { type: 'logo', brand: 'spotify', name: 'Spotify', look: 'round', page: 'right', x: 76, y: 104, w: 14, tilt: 8 },
          ],
        },
      ],
    },
    {
      slug: 'nagpur',
      title: 'nagpur',
      tab: { label: 'nagpur', color: TAB.sand },
      spreads: [
        {
          slug: 'nagpur',
          title: 'Nagpur',
          subtitle: 'home, the orange city',
          items: [
            { type: 'picture', id: 'nagpur-map', src: `${S}nagpur/map.png`, title: 'Nagpur', note: 'Zero Mile, the middle of the map', kind: 'print', page: 'left', x: 9, y: 37, w: 74, tilt: -2 },
            { type: 'tape', pattern: 'plain', color: MASKING, page: 'left', x: 2, y: 40, w: 26, tilt: -32 },
            { type: 'picture', id: 'nagpur-sign', src: `${S}nagpur/sign.png`, title: 'Nagpur.', kind: 'cutout', page: 'left', x: 50, y: 95, w: 42, tilt: 3 },
            { type: 'picture', id: 'orange-city', src: `${S}nagpur/orange-city.png`, title: 'Orange City', kind: 'cutout', page: 'left', x: 64, y: 27, w: 31, tilt: 14 },
            { type: 'picture', id: 'nagpur-coordinates', src: `${S}nagpur/coordinates.png`, title: 'Nagpur, 21.15° N, 79.09° E', kind: 'cutout', page: 'left', x: 10, y: 100, w: 30, tilt: -3 },

            { type: 'picture', id: 'deekshabhoomi', src: `${S}nagpur/deekshabhoomi.jpg`, title: 'Deekshabhoomi at night', kind: 'print', page: 'right', x: 4, y: 28, w: 52, tilt: -3, label: 'Deekshabhoomi', labelAt: 'left' },
            { type: 'tape', pattern: 'plain', color: MASKING, page: 'right', x: 22, y: 25, w: 17, tilt: 4 },
            { type: 'picture', id: 'nagpur-oranges', src: `${S}nagpur/oranges.jpg`, title: 'A pile of Nagpur oranges', kind: 'print', page: 'right', x: 47, y: 62, w: 47, tilt: 4, label: 'the oranges, obviously', labelAt: 'left' },
            { type: 'picture', id: 'nagpur-aerial', src: `${S}nagpur/aerial.jpg`, title: 'The Dr Keshav Baliram Hedgewar flyover at night, from above', note: 'photo: IANS', kind: 'print', page: 'right', x: 58, y: 20, w: 38, tilt: 5, label: 'flyover, at night', fix: 'none' },
            { type: 'note', text: 'tarri poha for breakfast, __saoji__ for dinner', color: TAB.sand, page: 'right', x: 6, y: 90, w: 40, tilt: -5 },
          ],
        },
        // Around the city: a lake, a bridge, a temple, and the tigers next door
        {
          slug: 'nagpur-city',
          title: 'The city',
          subtitle: 'and the tigers next door',
          right: { title: 'Around town', subtitle: 'and a little further' },
          items: [
            { type: 'picture', id: 'nagpur-ambazari', src: `${S}nagpur/ambazari.jpg`, title: 'Sunset over Ambazari Lake', note: 'photo by Dr Vallabh Kulkarni', kind: 'print', page: 'left', x: 5, y: 29, w: 62, tilt: -3, label: 'Ambazari, at sunset', labelAt: 'left' },
            { type: 'tape', pattern: 'plain', color: YELLOW, page: 'left', x: 26, y: 26, w: 20, tilt: 3 },
            { type: 'picture', id: 'nagpur-bridge', src: `${S}nagpur/bridge.jpg`, title: 'A cable-stayed bridge lit up at night', kind: 'print', page: 'left', x: 50, y: 66, w: 42, tilt: 4, label: 'the bridge, lit up', fix: 'none' },

            { type: 'picture', id: 'nagpur-dragon-palace', src: `${S}nagpur/dragon-palace.jpg`, title: 'The Dragon Palace Temple at Kamptee', kind: 'print', page: 'right', x: 6, y: 28, w: 56, tilt: 2, label: 'Dragon Palace, Kamptee', labelAt: 'left' },
            { type: 'tape', pattern: 'plain', color: MASKING, page: 'right', x: 24, y: 25, w: 18, tilt: -4 },
            { type: 'picture', id: 'nagpur-tiger', src: `${S}nagpur/tiger.jpg`, title: 'A Bengal tiger at Tadoba', note: 'the tiger capital of India', kind: 'print', page: 'right', x: 38, y: 76, w: 56, tilt: -4, label: 'a tiger at Tadoba', fix: 'none' },
            { type: 'note', text: 'Nagpur is the __tiger capital__ of India', color: TAB.sand, page: 'right', x: 64, y: 30, w: 30, tilt: 6 },
          ],
        },
      ],
    },
  ],
  extras: {
    // Stickers on the black cover, as on a laptop
    cover: [
      { type: 'logo', brand: 'hackerone', name: 'HackerOne', look: 'round', page: 'right', x: 14, y: 14, w: 18, tilt: -10 },
      { type: 'logo', brand: 'kalilinux', name: 'Kali Linux', look: 'square', page: 'right', x: 70, y: 10, w: 16, tilt: 12 },
      { type: 'logo', brand: 'burpsuite', name: 'Burp Suite', look: 'round', page: 'right', x: 74, y: 64, w: 16, tilt: 8 },
      { type: 'logo', brand: 'tryhackme', name: 'TryHackMe', look: 'cut', page: 'right', x: 14, y: 70, w: 18, tilt: -8 },
      { type: 'logo', brand: 'python', name: 'Python', look: 'cut', page: 'right', x: 46, y: 108, w: 14, tilt: 14 },
      { type: 'mark', text: 'BUG BOUNTY', color: RED, page: 'right', x: 18, y: 112, w: 8, tilt: -12 },
      { type: 'picture', id: 'intigriti-exceptional', src: `${S}intigriti-exceptional-severity.png`, title: 'Intigriti: Exceptional severity', kind: 'sticker', page: 'right', x: 58, y: 118, w: 36, tilt: 7 },
    ],
    contents: [
      { type: 'tape', pattern: 'plain', color: TAB.pink, page: 'left', x: 62, y: 6, w: 28, tilt: 8 },
    ],
    intro: [
      { type: 'picture', id: 'profile', src: `${S}profile.png`, title: 'Harshdeep Athawale', kind: 'print', page: 'right', x: 7, y: 9, w: 50, tilt: -3, fix: 'none' },
      { type: 'text', text: 'a security researcher who builds software and __breaks it__.', page: 'right', x: 61.5, y: 13, w: 34, tilt: 3, size: 5.6 },
      {
        type: 'text',
        text: "you can find **35+ bug reports**, the projects I built from them, and !!the things I like!!: hackathons, badges, writing and films.",
        page: 'right', x: 9, y: 70, w: 84, tilt: -1, size: 5.6,
      },
      { type: 'tape', pattern: 'plain', color: SKY, page: 'right', x: 22, y: 4.5, w: 22, tilt: 6 },
      { type: 'doodle', shape: 'code', color: PENCIL, page: 'right', x: 12, y: 108, w: 14, tilt: -6 },
      { type: 'text', text: 'a constant WIP', color: '#d84f6f', page: 'right', x: 49.5, y: 133.5, w: 40, tilt: -2, size: 5.6 },
    ],
  },
};

/** Every spread in the book, in order */
const scrapbookSpreads = scrapbook.chapters.flatMap((chapter) => chapter.spreads);

/** Every picture in the book: on the cover and the first pages, the chapters', the last page's */
export const scrapbookPictures = [
  ...scrapbook.extras.cover,
  ...scrapbook.extras.contents,
  ...scrapbook.extras.intro,
  ...scrapbookSpreads.flatMap((spread) => spread.items),
].filter((item): item is ScrapbookPicture => item.type === 'picture');
