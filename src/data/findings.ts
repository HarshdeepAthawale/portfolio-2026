/**
 * The bugs I write up: one page each at /findings/<slug>/, opened from their stickers on the
 * scrapbook's Findings page, as a project's photo opens its page. Every one is fixed, and
 * written so nobody can replay it: no live hosts, endpoints, keys, tokens or anyone's data.
 */

export interface FindingSection {
  heading: string;
  paragraphs: string[];
  /** A short list after the paragraphs */
  list?: string[];
}

export interface Finding {
  slug: string;
  company: string;
  /** What it was, short, for the sticker and the page's title */
  title: string;
  /** One line under the title: what it let someone do */
  summary: string;
  severity: 'Critical' | 'High' | 'Medium';
  cvss?: string;
  /** The kind of bug */
  kind: string;
  /** Where it was reported */
  platform?: string;
  year: string;
  status: string;
  sections: FindingSection[];
  /** The full story somewhere else */
  more?: { label: string; url: string };
}

export const findings: Finding[] = [
  {
    slug: 'red-bull-graphql-pii',
    company: 'Red Bull',
    title: 'Red Bull: unauthenticated GraphQL',
    summary: 'A forgotten CMS staging backend handed real applicants’ names, emails and phone numbers to anyone who asked, with no login at all.',
    severity: 'Critical',
    cvss: '9.1',
    kind: 'Broken access control',
    platform: 'Intigriti',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'The hunt',
        paragraphs: [
          'Red Bull runs a disclosure programme with a wide scope across its subdomains. Scopes like that are a gift: the damage is rarely on the polished main site, it’s on the hosts everyone forgot about.',
          'One hostname carried two words that light up like a flare: cms and staging. A content backend, before production, for Red Bull Batalla, a freestyle rap competition with thousands of real applicants. Staging usually means production’s data with the security turned down.',
          'The response headers named the CMS. That product is known for one easy permissions mistake, so I didn’t need an exploit, only to check whether it had been made here.',
        ],
      },
      {
        heading: 'What was wrong',
        paragraphs: ['Two ordinary settings, stacked:'],
        list: [
          'The public role could read collections holding real user data, with no account needed.',
          'GraphQL introspection was on, handing every visitor a map of everything that could be queried.',
        ],
      },
      {
        heading: 'What was exposed',
        paragraphs: [
          'About 140 user records (names, emails, country and internal identity IDs) and the audition forms, with applicants’ full names and phone numbers. The CMS’s own admin accounts could be listed too, though their passwords and tokens were masked, so I reported that as enumeration, not takeover.',
          'One detail settled it: a real @redbull.com employee address in the data. That ended the “it’s only staging, it’s test data” argument before it started.',
        ],
      },
      {
        heading: 'Why 9.1',
        paragraphs: [
          'I scored it a conservative 7.5, confidentiality only. The programme rated it 9.1 Critical: no barrier to reach it, direct personal data, the whole dataset rather than one record, and real GDPR exposure for the applicants in it.',
        ],
      },
      {
        heading: 'The lesson',
        paragraphs: [
          '“It’s just staging” isn’t a defence. A staging server on the internet is still on the internet, and real data stays real whatever the hostname says. Lock the public role down, turn introspection off, and keep real data out of non-production.',
        ],
      },
    ],
  },
  {
    slug: 'netflix-auth-bypass',
    company: 'Netflix',
    title: 'Netflix: Law Enforcement Portal auth bypass',
    summary: 'An authentication bypass on the portal Netflix uses for law enforcement requests, found by reading what the front end gave away.',
    severity: 'High',
    cvss: '8.6',
    kind: 'Authentication bypass',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'How I found it',
        paragraphs: [
          'Not with a payload. The way in was what the portal’s front end shipped to every browser: its source maps, old copies of its JavaScript in public archives, and a token hardcoded in the code.',
          'Put together, they showed how the portal checked who you were, and how to get past that check.',
        ],
      },
    ],
    more: { label: 'The whole story, on Medium', url: 'https://medium.com/@harshdeepathawale' },
  },
  {
    slug: 'coca-cola-unauthenticated-api',
    company: 'Coca-Cola',
    title: 'Coca-Cola: the app that trusted everyone',
    summary: 'An internal event app returned 892 employees’ details to anyone, and let a stranger write records into its production database.',
    severity: 'Medium',
    cvss: '5.3',
    kind: 'Broken access control',
    platform: 'Coca-Cola VDP',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'Read the client',
        paragraphs: [
          'The app was a networking tool for a big internal conference. Its front end has to know the API’s addresses to call them, so they’re shipped to your browser in plain JavaScript. Reading it laid out every endpoint: users, connections, attendance.',
          'The same files held live access keys. A secret shipped to the browser isn’t a secret.',
        ],
      },
      {
        heading: 'The one question',
        paragraphs: [
          'If I ask as a complete stranger, with no login and no token, does the server answer? It did. The “list all users” endpoint returned every employee registered for the event in one call: 892 people.',
        ],
      },
      {
        heading: 'The half nobody expects',
        paragraphs: [
          'The “create” endpoints were just as open. A new user and a fake attendance record, both sent anonymously, were accepted and stored in production. Read access leaks your data; write access lets a stranger put things into your systems that your own tools then trust. My test records were flagged for removal in the report.',
        ],
      },
      {
        heading: 'What was exposed',
        paragraphs: ['For 892 employees, readable by anyone:'],
        list: [
          'Full names and corporate email addresses.',
          'Physical RFID badge identifiers.',
          'Event and registration data tied to each person.',
        ],
      },
      {
        heading: 'The fix',
        paragraphs: [
          'Authenticate every endpoint, reads and writes, before any data is returned or accepted; on writes, check the caller may change that record; keep keys server-side and rotate anything that ever reached the browser. Coca-Cola reproduced it, fixed it and closed the report.',
        ],
      },
    ],
  },
  {
    slug: 'anduril-subdomain-takeover',
    company: 'Anduril',
    title: 'Anduril: recruiting email takeover',
    summary: 'A recruiting email subdomain still pointed at Mailgun after the account was gone, so anyone could claim it and send or receive mail as Anduril Recruiting.',
    severity: 'High',
    cvss: '8.2',
    kind: 'Subdomain takeover',
    platform: 'HackerOne',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'What I found',
        paragraphs: [
          'A subdomain Anduril’s recruiting team once used for email still had its DNS records pointing at Mailgun: a CNAME, and MX records routing its mail there. But the domain was no longer in any Mailgun account, which the service’s own “page not found” reply confirmed on both HTTP and HTTPS.',
          'Records left behind after a service is switched off are a classic takeover: the next person to claim the name on that service owns it.',
        ],
      },
      {
        heading: 'What an attacker could do',
        paragraphs: ['I stopped at proving the records dangled and didn’t claim the domain. Whoever did could:'],
        list: [
          'Send mail as the recruiting team, passing SPF, to candidates and employees in the defence industry.',
          'Receive anything sent to the subdomain, including replies to old recruiting emails.',
        ],
      },
      {
        heading: 'The fix',
        paragraphs: [
          'Delete the dangling CNAME and MX records, or reclaim the domain first if it’s still needed, then audit every subdomain that points at a third-party service and check each is still claimed.',
        ],
      },
    ],
  },
  {
    slug: 'nvidia-dangling-dns',
    company: 'NVIDIA',
    title: 'NVIDIA: subdomains serving a casino',
    summary: 'Three old nvidia.com subdomains still pointed at a server NVIDIA no longer owned, and it was serving gambling pages under NVIDIA’s name.',
    severity: 'High',
    cvss: '7.5',
    kind: 'Subdomain takeover',
    platform: 'Intigriti',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'What I found',
        paragraphs: [
          'Three subdomains under NVIDIA’s compute zone, named for a conference, a staging box and a dev box, still had DNS records pointing at one IP address. That address no longer belonged to NVIDIA: it had been handed on to a mass-hosting provider.',
          'Whoever had it now was serving Thai casino and slots pages to anyone who visited those nvidia.com addresses.',
        ],
      },
      {
        heading: 'How I confirmed it',
        paragraphs: ['Nothing clever, just three checks:'],
        list: [
          'The subdomains resolved, through a public resolver, to the same outside address.',
          'The address’s owner, on record, wasn’t NVIDIA.',
          'The server answered any nvidia.com hostname with gambling content, so nobody was targeting NVIDIA. The records had simply been forgotten when the machines were switched off.',
        ],
      },
      {
        heading: 'Why it matters',
        paragraphs: ['Whoever holds that address controls what those nvidia.com names show:'],
        list: [
          'Phishing that looks real: a login page on an nvidia.com address.',
          'Malware served to anyone arriving from an old link, bookmark or search result.',
          'NVIDIA’s name attached to illegal gambling.',
        ],
      },
      {
        heading: 'The fix',
        paragraphs: [
          'Delete the stale records, then check every remaining record in the zone still points at address space NVIDIA controls. When a machine is switched off, its DNS records should go with it.',
        ],
      },
    ],
  },
  {
    slug: 'superdrug-health-appointments-idor',
    company: 'Superdrug',
    title: 'Superdrug: one leaked key, forty healthcare companies',
    summary: 'Production login credentials for Superdrug’s online GP service sat in its public JavaScript, and the platform behind it didn’t keep its customers apart.',
    severity: 'High',
    cvss: '8.6',
    kind: 'Broken access control (IDOR)',
    platform: 'Intigriti',
    year: '2026',
    status: 'Fixed',
    sections: [
      {
        heading: 'Read the client, again',
        paragraphs: [
          'Superdrug’s online GP service books video consultations through a healthcare platform that dozens of insurers and providers share. Its front end, like every front end, ships its JavaScript to your browser, and that bundle held the app’s own OAuth client ID and secret.',
          'A test-environment pair had already been reported as a leaked secret. What I added was that the production pair worked too, and what it opened.',
        ],
      },
      {
        heading: 'From a key to a session',
        paragraphs: [
          'With those credentials anyone could ask for a token as Superdrug’s application, with no user account at all, and get a valid production session back. That alone exposed Superdrug’s own GP appointment schedule: hundreds of production slots.',
        ],
      },
      {
        heading: 'The real bug: nobody checked the tenant',
        paragraphs: [
          'The appointments endpoint took an organisation’s number in its path. Change Superdrug’s number for another one and the same session returned that organisation’s appointments instead. The platform checked that you were logged in, never whose data you were asking for.',
          'Walking the numbers listed more than 40 organisations on the production platform, among them major insurers and healthcare providers across Britain and Ireland, with hundreds of appointments each.',
        ],
      },
      {
        heading: 'Why it was serious',
        paragraphs: ['Leaked credentials are one bug; broken tenant isolation is another, and together they meant:'],
        list: [
          'No account needed: the key was public.',
          'Healthcare data, across organisations that never shared anything with Superdrug.',
          'A map of the rest: the test environment’s public API docs listed endpoints for patient records, consultations and prescriptions.',
        ],
      },
      {
        heading: 'The fix',
        paragraphs: [
          'Rotate both credential pairs and keep client secrets on a server, never in a bundle. Above all, scope every request to the tenant its token belongs to, so one organisation’s session can only ever see its own data. And keep test environments and their API docs off the public internet.',
        ],
      },
    ],
  },
];

export const findingHref = (slug: string) => `/findings/${slug}/`;
