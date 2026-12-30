// Content for each project detail page, keyed by the slug used in /projects/:slug.
//
// Every project has a `year`, shown on its home page card and in its banner.
//
// Software project pages render these sections when the data is present:
//   banner    – { logo, background }: logo image and optional background image
//               (about 2400 x 600) for the full-width banner. The background stays
//               pinned while the page scrolls, with a tint toward the bottom behind
//               the title. Import images from src/assets/; null shows a plain banner.
//               Optional position: which part of the image stays in view on narrow
//               screens, as a CSS background-position (default 'right center').
//   overview  – Array of paragraphs (plain strings) describing the project.
//               A nested array becomes a bulleted list, e.g. ['Intro:', ['Point one', 'Point two']].
//   stack     – Array of main layers, drawn left → right as connected squares,
//               frontend first. Any layer can have `branches`, drawn below it and
//               connected with angled lines (e.g. the services an API talks to).
//               Each layer: { layer: 'API', name: 'Golang', detail, logo, branches: [] }
//                 layer    – small label above the square (e.g. 'Frontend')
//                 name     – the technology, shown in bold
//                 detail   – optional small line under the name
//                 logo     – optional image imported from src/assets/
//                 branches – optional list of { name, detail, logo }
//   website   – optional URL; shows a "Visit …" button after the overview.
//   liveView  – { url, title, description, note }: embeds a running app in a frame on the page,
//               with an "offline" message if nothing answers at that address.
//   architecture – { src, alt, note }: a full-width diagram in its own section, linked to the full-size file.
//   features  – Array of key features, each { title, description, media: [] }.
//               Leave `media` out for a text-only section; an empty list shows a placeholder.
//               logo: { src, alt }, or a list of them, shows a logo in place of media, or above the title if there is media.
//               featuresHeading renames the section (default 'Key Features').
//               description: one string, or a list like overview (paragraphs and nested bullet lists).
//               media items: { type: 'image', src, alt } or { type: 'video', src, poster, aspectRatio }
//               (aspectRatio like '9 / 16' reserves a video's frame before it loads).
//               Add `ambient: true` to a video to make it play like a moving photo:
//               always muted and looping, with no controls. With `mediaLayout: 'row'`,
//               ambient videos sit side by side.
//               Images are shown in a 2:1 frame; add `uncropped: true` to show one at
//               its full height instead.
//               Add `mediaLayout: 'row'` to a feature to show its photos side by side
//               at one shared height, uncropped (good for pairs of phone photos).
//               Add `mediaLayout: 'grid'` for a two-column grid of photos in 3:4 frames
//               (good for four phone photos).
//
// PLACEHOLDER CONTENT: every software project below uses example text and an example
// stack. Replace it with the real description, stack, images and features.

import homeServerBanner from '../assets/HomeServer-Banner.png';
import homeServerArchitecture from '../assets/home-server-architecture.svg';
// JPG converted from server-picture.HEIC, resized and saved without photo metadata
import serverPhoto from '../assets/server-picture-web.jpg';
import dockerLogo from '../assets/docker-logo.webp';
import linuxLogo from '../assets/linux-logo.webp';
import ubuntuLogo from '../assets/ubuntu-logo.png';
import piHoleLogo from '../assets/pi-hole-logo.webp';
import postgresLogo from '../assets/postgresql-logo.png';
import rookieLogo from '../assets/rookie-logo.svg';
import sambaLogo from '../assets/samba-logo.webp';
import tailscaleLogo from '../assets/tailscale-logo.png';
import openPortfolioBanner from '../assets/open-portfolio-banner.png';
import moneyLensBanner from '../assets/MoneyLens-Banner.png';
import moneyLensFeature1 from '../assets/moneylens-key-feature-1.png';
import moneyLensFeature2 from '../assets/moneylens-key-feature-2.png';
import moneyLensFeature3 from '../assets/moneylens-key-feature-3.png';
import empowrInbox from '../assets/empowr-key-feature-2.png';
// Copy with a classmate's name blurred (original: empowr-key-feature-1.png).
import empowrKnowledgeBase from '../assets/empowr-key-feature-1-private.png';
import empowrBanner from '../assets/empowr-banner.png';
// Flight radar photos: JPGs converted from the iPhone HEIC originals.
import flightRadarBack from '../assets/flight-radar-key-feature-1a.jpg';
import flightRadarBoard from '../assets/flight-radar-key-feature-1b.jpg';
import flightRadarDarkMap from '../assets/flight-radar-key-feature-2a.jpg';
import flightRadarLightMap from '../assets/flight-radar-key-feature-2b.jpg';
import flightRadarWifi from '../assets/flight-radar-key-feature-3.jpg';
import flightRadarBanner from '../assets/flight-radar-banner.png';
// DMX photos: web-sized copies (originals, including the HEIC and MOV files, are kept alongside)
import dmxBanner from '../assets/dmx-stage-banner.jpg';
import dmxGear1 from '../assets/dmx-stage-key-feature-1a-web.jpg';
import dmxGear2 from '../assets/dmx-stage-key-feature-1b-web.jpg';
import dmxGear3 from '../assets/dmx-stage-key-feature-1c-web.jpg';
import dmxGear4 from '../assets/dmx-stage-key-feature-1d-web.jpg';
import dmxRepair1 from '../assets/dmx-stage-key-feature-2a-web.jpg';
import dmxRepair2 from '../assets/dmx-stage-key-feature-2b-web.jpg';
import dmxRepair3 from '../assets/dmx-stage-key-feature-2c-web.jpg';
import dmxRepair4 from '../assets/dmx-stage-key-feature-2d-web.jpg';
import dmxShowVideo1 from '../assets/dmx-stage-key-feature-3a-web.mp4';
import dmxShowVideo2 from '../assets/dmx-stage-key-feature-3b-web.mp4';
// Copy with the real phone numbers and emails blurred (original: empowr-key-feature-3.png).
import empowrContacts from '../assets/empowr-key-feature-3-private.png';
import openPortfolioFeature1 from '../assets/open-portfolio-key-feature-1.png';
import openPortfolioFeature2 from '../assets/open-portfolio-key-feature-2.png';
import openPortfolioFeature3 from '../assets/open-portfolio-key-feature-3.png';
// Trimmed and padded to 2:1 from open-portfolio-key-feature-4.png (the original is kept).
import openPortfolioFeature4 from '../assets/open-portfolio-key-feature-4-wide.png';

const openPortfolioStack = [
  {
    layer: 'Frontend',
    name: 'React Native',
    logo: null,
    branches: [
      { name: 'Website', logo: null },
      { name: 'Mobile App', logo: null },
    ],
  },
  {
    layer: 'API',
    name: 'Golang',
    logo: null,
    branches: [
      { name: 'Claude Agent', detail: 'AI Assistant', logo: null },
      { name: 'Resend', detail: 'Email', logo: null },
      { name: 'SnapTrade', detail: 'Brokerage Connections', logo: null },
    ],
  },
  { layer: 'Host', name: 'Microsoft Azure', logo: null },
  { layer: 'Database', name: 'Azure SQL', logo: null },
];

// DRAFT DESCRIPTIONS — written from the screenshots; rewrite them in your own words.
const openPortfolioFeatures = [
  {
    title: 'Data & Analytics',
    description:
      "Users are able to explore a wide range of features to analyze congressional trade data. For example, the candlestick chart shows trades over time against Nvidia. Nvidia is one of the most actively traded stocks by members of Congress and users are able to see who was trading it and when.",
    media: [{ type: 'image', src: openPortfolioFeature1, alt: 'NVDA price chart with congressional trade markers and a trade details tooltip' }],
  },
  {
    title: 'AI Assistant',
    description:
      "A built-in AI chat, powered by a Claude agent, is connected to all of OpenPortfolio's data and tools to assist users with analyzing trades, exploring data, and making sense of insider trading activity.",
    media: [{ type: 'image', src: openPortfolioFeature2, alt: 'OpenPortfolio AI Chat Room answering a question about a lawmaker’s recent trades' }],
  },
  {
    title: 'Brokerage Connections',
    description:
      'Users are able to connect their personal brokerage accounts through a secure portal using SnapTrades API which is connected to all major brokerage platforms. OpenPortfolio uses this data to provide push notifications and alerts about relevant trades and activity happening in congress, insider trading, and in the news.',
    media: [{ type: 'image', src: openPortfolioFeature3, alt: 'Connected Accounts page showing a linked brokerage through SnapTrade' }],
  },
  {
    title: 'Mobile App',
    description:
      'Open Portfolio will also be supported on mobile devices. Currently the app is being tested on Apple\'s TestFlight platform. The provided screenshots are real examples of the app in use where users are able to see congressional data, recent activity in their portfolio accounts, and settings for their personalized accounts.',
    media: [{ type: 'image', src: openPortfolioFeature4, alt: 'Three OpenPortfolio mobile app screens: Congress home, recent activity, and profile' }],
  },
];

  const moneyLensStack = [
    {
      layer: 'Frontend', name: 'React Vite', logo: null,},
    {
      layer: 'API',
      name: 'Golang',
      logo: null,
      branches: [
        { name: 'Plaid', detail: 'Bank Account Connection', logo: null },
      ],
    },
    { layer: 'Host', name: 'Microsoft Azure', logo: null },
    { layer: 'Database', name: 'Azure SQL', logo: null },
  ];

  const empowrStack = [
    {
      layer: 'Frontend', name: 'Razor Pages', logo: null,},
    {
      layer: 'Backend',
      name: '.NET',
      logo: null,
    },
    { layer: 'Host', name: 'Microsoft Azure', logo: null },
    { layer: 'Database', name: 'Azure SQL', logo: null },
  ];

// DRAFT DESCRIPTIONS — written from the screenshots; rewrite them in your own words.
const moneyLensFeatures = [
  {
    title: 'Login & Authentication',
    description:
      'Since users are uploading sensitive financial data, MoneyLens implements secure login and authentication mechanisms to protect their accounts and personal information. This includes authentication that uses bcrypt password hashing, server-side session records, and AES-GCM-Encrypted session cookies. Authentication is checked on every request to ensure that only authorized users can access their data.',
    media: [{ type: 'image', src: moneyLensFeature1, alt: 'MoneyLens login page with the "See More. Grow More." tagline' }],
  },
  {
    title: 'Workspace Hubs',
    description:
      'Workspace Hubs allows users to custom make their own ecosystems. For example, users can create a Workspace Hub for all accounts from American Express, another for investment accounts. This helps users organize their financial data in a way that makes sense to them.',
    media: [{ type: 'image', src: moneyLensFeature2, alt: 'Spend Analyzer showing a category pie chart and top-category table for a workspace' }],
  },
  {
    title: 'Unified Transactions',
    description:
      'Transactions from every connected account appear in one table, with a tab for each account. Users can filter by date, amount, merchant, and category, choose which columns to show, and sync the latest transactions from Plaid on demand.',
    media: [{ type: 'image', src: moneyLensFeature3, alt: 'Transactions table with filter options and per-account tabs' }],
  },
];

// DRAFT DESCRIPTIONS — written from the screenshots; rewrite them in your own words.
const empowrFeatures = [
  {
    title: 'Team Communication',
    description:
      'Managers are able to send out announcements and tasks to their team for employees to view. Employees are also able to communicate back through replies to announcements and tasks. There is also a messaging system for direct communication between team members.',
    media: [{ type: 'image', src: empowrInbox, alt: 'Empowr Team inbox listing messages with names and dates' }],
  },
  {
    title: 'Knowledge Base',
    description:
      'Teams can publish knowledge base articles with tags, embedded videos to demonstrate processes and "how-tos". This is useful for opening and closing tasks, onboarding employees, and providing a central place of reference.',
    media: [
      {
        type: 'image',
        src: empowrKnowledgeBase,
        alt: 'Knowledge base article with tags, an embedded video, and a step-by-step explanation',
        uncropped: true,
      },
    ],
  },
  {
    title: 'Employee Contacts',
    description:
      'Owners and managers are able to view the contact information of all employees. Managers also have the ability to add, edit, and remove employee contacts as needed. Adding an employee will send a custom email invitation to the new employee to sign up with the team.',
    media: [{ type: 'image', src: empowrContacts, alt: 'Empowr Team contact list of employees with phone numbers and emails' }],
  },
];

// DRAFT DESCRIPTIONS — written from the photos; rewrite them in your own words.
const flightRadarFeatures = [
  {
    title: 'The Hardware',
    description:
      'By using a Raspberry Pi 3 mounted to a 7 inch touchscreen display, the project creates a compact flight radar that only needs wifi connection to get started out of the box.',
    mediaLayout: 'row',
    media: [
      { type: 'image', src: flightRadarBack, alt: 'Back of the display with the Raspberry Pi mounted on it' },
      { type: 'image', src: flightRadarBoard, alt: 'Top-down view of the Raspberry Pi attached to the 7-inch DSI display board' },
    ],
  },
  {
    title: 'Live Flight Map',
    description:
      "As displayed, the flight radar shows live aircraft overhead on a map. Each aircraft shows flight code, altitude, and speed. The display is able to be switched from light and dark mode as needed.",
    mediaLayout: 'row',
    media: [
      { type: 'image', src: flightRadarDarkMap, alt: 'Flight radar display showing live aircraft on a dark map' },
      { type: 'image', src: flightRadarLightMap, alt: 'Flight radar display showing live aircraft on a light map' },
    ],
  },
  {
    title: 'On-Device Wi-Fi Setup',
    description:
      'Usually for Raspberry Pi devices, internet connection needs to be setup manually through configuration files. This project simplifies the process by allowing users to select and connect to a wifi network directly from the touchscreen display.',
    media: [{ type: 'image', src: flightRadarWifi, alt: 'Touchscreen Wi-Fi network picker on the flight radar display', uncropped: true }],
  },
];

const dmxFeatures = [
  // DRAFT descriptions written from the photos: rewrite them in your own words.
  {
    title: 'The Equipment',
    description:
      'The rig started as a collection of used stage lighting: 5 Blizzard Wink Moving Heads, 2 static LED lights, 4 strobe lights, and a mydmx 3 lighting controller.',
    mediaLayout: 'grid',
    media: [
      { type: 'image', src: dmxGear1, alt: 'Five small moving-head lights on a garage floor' },
      { type: 'image', src: dmxGear2, alt: 'LED par can light in a cardboard box' },
      { type: 'image', src: dmxGear3, alt: 'LED panel lights and cables laid out on the floor' },
      { type: 'image', src: dmxGear4, alt: 'USB-to-DMX interface held in a hand' },
    ],
  },
  {
    title: 'Rebuilding the Moving Heads',
    description:
      ['All fixtures needed repair, but by using one of the moving heads as a donor, I was able to fix most of the problems on the other lights.',
      'Fixes include:',
      [
        'Buying new pan/tilt stepper motors (Cost under $40 in total)',
        'Reseating and recalibrating the timing belts',
        'Replacing burnt SMD LED chips to the LED PCB (Free by using cheap light used for scraps)',
        'Rewiring the LED ring and motor cables to internal wire harnesses',
        'Recalibrating the settings and movement (Home Position Calibration / DMX Addressing & Limit Recalibration)',
      ]],
    mediaLayout: 'grid',
    media: [
      { type: 'image', src: dmxRepair1, alt: 'Moving head with its cover removed and its control board exposed' },
      { type: 'image', src: dmxRepair2, alt: 'Inside of a moving head showing the tilt gear and belt' },
      { type: 'image', src: dmxRepair3, alt: 'Moving head opened up with wiring and the LED board removed' },
      { type: 'image', src: dmxRepair4, alt: 'Circuit board from the moving head held in a hand' },
    ],
  },
  {
    title: 'The Lights in Action',
    description:
      'With the fixtures repaired and addressed, the lights are now able to be ran in a full lighting setup. I use mydmx 3.0 to program all the lights together for synchronized effects.',
    mediaLayout: 'row',
    media: [
      { type: 'video', src: dmxShowVideo1, aspectRatio: '9 / 16', ambient: true, alt: 'Repaired moving head light on a table' },
      { type: 'video', src: dmxShowVideo2, aspectRatio: '9 / 16', ambient: true, alt: 'Moving head lights running a lighting effect' },
    ],
  },
];

// DRAFT: check each section against what is actually set up.
const homeServerSections = [
  {
    title: 'Hardware & OS',
    logo: [{ src: ubuntuLogo, alt: 'Ubuntu' }, { src: linuxLogo, alt: 'Linux' }],
    description: [
      'The server runs on bare-metal hardware with an Ubuntu operating system. The server runs on the following specs:',
      ['Intel i7-9700K', '32 GB DDR4 RAM', 'Samsung 990 1 TB NVMe SSD', 'RX 7700 XT 12 GB VRAM GPU (dedicated for the LLM)', 'Geforce 1080 Ti GPU'],
    ],
    media: [{ type: 'image', src: serverPhoto, alt: 'The desktop that runs the server, next to its monitor and keyboard', uncropped: true }],
  },
  {
    title: 'Docker',
    description: 'Docker manages all server services as containers. Each service runs independently, making it easier to update and maintain without affecting others.',
    logo: { src: dockerLogo, alt: 'Docker' },
  },
  {
    title: 'Network Security & Firewall',
    logo: { src: tailscaleLogo, alt: 'Tailscale' },
    description: 'The server is blocked from incoming traffic by default. Only Rookie chat room & voice assistant, Pi-Hole, website service, and ADS-B receiver are accessible. Tailscale lets me reach the Rookie chat room privately outside of my home network.',
  },
  {
    title: 'Pi-hole',
    logo: { src: piHoleLogo, alt: 'Pi-hole' },
    description: 'Pi-hole is the DNS server for the devices on my network, blocking ads and trackers before they load.',
  },
  {
    title: 'Rookie: Local AI Agent',
    logo: { src: rookieLogo, alt: 'Rookie' },
    description: [
      'Rookie is my custom made AI agent using Ollama as a local LLM. Rookie has an MCP wrapper around PostgreSQL and Samba for data management and file access and has a seperate service for managing voice assistants to a microphone and speaker.',
      'Rookie is built around privacy and security. All data stays on the server, private chats can be enabled to remove context from web search api calls, allows broad memory to retain context across sessions, and the ability to update the model locally without sending data to external servers.',
    ],
  },
  {
    title: 'PostgreSQL',
    logo: { src: postgresLogo, alt: 'PostgreSQL' },
    description: 'PostgreSQL is the database behind the server. For now, its only purpose is to store data for Rookie. In the future, I plan to move away from Microsoft Azure SQLs and rely solely on PostgreSQL for all data storage.',
  },
  {
    title: 'File Storage & Search',
    logo: { src: sambaLogo, alt: 'Samba' },
    description: 'All of my files and pictures are stored on the server, shared over my network with Samba, with a search system to find them. In the future, I plan to migrate to Nextcloud to upload files from my phone and access them remotely.',
  },
  {
    title: 'Self-Hosted Apps',
    description: 'The server also runs my own projects, including this website and the ADS-B flight receiver. I plan to move all of my personal projects from Microsoft Azure to the server.',
  },
];

export const projects = {
  'open-portfolio': {
    title: 'OpenPortfolio',
    category: 'Software',
    year: 2026,
    banner: { logo: null, background: openPortfolioBanner },
    website: 'https://www.openportfolioonline.com/',
    overview: [
      'Open Portfolio is a financial and insider trading tool to help users make more informed choices about their investments. Though the data is public through the House and Senate pages and SEC filings, it can be difficult for users to gain meaning from it.',
      'Users have the ability to get personalized news about stock movements and insider trades, connect their brokerage account to get a more personalized experience, interact with analysis tools including backtesters against congressman, charts showing trends over time, and an AI assistant for insights.'
    ],
    stack: openPortfolioStack,
    features: openPortfolioFeatures,
  },
  moneylens: {
    title: 'MoneyLens',
    category: 'Software',
    year: 2025,
    banner: { logo: null, background: moneyLensBanner, position: 'center' },
    overview: [
      'This project is designed to bypass applications that charge $10-$30 a month to organize and display bank data. By using Plaid I can pay small fees, around 30 cents per api call, to gather data from all of my bank accounts, credit cards, and investment portfolios.',
      'The plan is to only call Plaids api once a month, which will make a theoretical monthly cost of 30 cents, to gather uniform data. This will let me create a program that only needs to read data in one way instead of having to convert the way banks organize their own data and account for all of the different ways data would need to be read through the program.',
      'The project is planned to include the following features:',
      [
        'Transaction list – Show transactions from all accounts in a uniformed table',
        'Spend analyzer by category – Organize transactions by category in a pie chart',
        'Subscription tracker – List all subscriptions that are being tracked and present costs of each and total of all subscriptions',
        'Investment watcher – Display a chart of the trajectory of all investment accounts and each individual account',
        'Spending habits by account – Display the amount spent by each account/credit card',
      ],
    ],
    stack: moneyLensStack,
    features: moneyLensFeatures,
  },
  empowr: {
    title: 'Empowr',
    category: 'Software',
    year: 2024,
    banner: { logo: null, background: empowrBanner, position: 'center' },
    overview: [
      'Empowr focuses on employer needs that consists of a knowledge base system for employees, scheduling, and a messaging system to communicate between employees, managers, and owners.',
      'Empowr is aimed to simplify business needs by compacting all management tools into one application. This will help by not having to move company and employee data on multiple software applications, but instead letting the company pick and choose the software they need from Empowr.',
    ],
    stack: empowrStack,
    features: empowrFeatures,
  },

  'at-home-server': {
    title: 'At Home Server',
    category: 'Hardware + Software',
    year: 2026,
    banner: { logo: null, background: homeServerBanner, position: 'center' },
    overview: [
      'Instead of relying on cloud services for my data and applications I decided to build an at home server ran in a virtual machine on my desktop (soon to be moved to a dedicated server). This server will host my personal services (this website and the ADS-B flight radar display), store all of my files, run an ad blocker on my network, keep a local database, and run a custom made LLM, called Rookie, to run a chat room, voice assistant, and an MCP (Model Context Protocol) over my file storage and database.',
    ],
    architecture: { src: homeServerArchitecture, alt: 'Architecture diagram of the home server, its services and network connections', note: 'Don\u2019t worry, all IP addresses and ports in the diagram are fake for show' },
    featuresHeading: 'Inside the Server',
    features: homeServerSections,
  },

  // Hardware pages use the same sections; anything left out is simply not shown.
  'ads-b-flight-radar': {
    liveView: {
      url: 'https://faatrackersimulator-902000968704.us-central1.run.app/',
      title: 'Live Radar',
      description: 'The radar running live. Drag and zoom the map to explore the airspace around Lima, OH.',
      // Shown smaller and in italics on its own line under the description
      note: '(Hosted on Google Cloud Run, to keep costs down, the map updates every 180 seconds when triggered. Wifi settings disabled when running on server)',
    },
    title: 'Real-Time ADS\u2011B Flight Radar Display',
    category: 'Hardware',
    year: 2026,
    banner: { logo: null, background: flightRadarBanner, position: 'center' },
    overview: ['This project displays ADS-B flight data from adsb.lol independent receivers pulling every 90 seconds. Adsb.lol formats the raw flight data into a readable format for the display. The algorithm is designed to predict flight paths in between updates. The display is locked on Lima, OH and displays a map of the surrounding airspace.'],
    features: flightRadarFeatures,
  },
  'dmx-stage-lighting': {
    title: 'DMX Stage Lighting Rebuild & Control System',
    category: 'Hardware',
    year: 2026,
    banner: { logo: null, background: dmxBanner, position: 'center' },
    overview: ['The bar I work at had multiple dmx lights that were in storage for parts such as the Blizzard Wink moving heads. The light technician team deamed these lights unusable, so I decided to take them to get them working again. This involved completely disassembling the lights, repairing or replacing faulty components, and reassembling them to full functionality.',
      'In total, I was able to restore 4 of the moving head lights valued at $800 each new.',
    ],
    features: dmxFeatures,
  },
};
