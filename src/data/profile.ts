// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  text, links and screenshots — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Touseef Amjad",
  firstName: "Touseef",
  role: "Senior React Native Developer",
  location: "Islamabad, Pakistan",
  email: "touseef138@gmail.com",
  phone: "+92 307 5839836",
  whatsapp: "https://wa.me/923075839836",
  linkedin: "https://www.linkedin.com/in/touseef-amjad-442973206/",
  github: "https://github.com/touseefx2",
  resume: "/Touseef-Amjad-Resume.pdf",
  photo: "/touseef.jpg",
  available: true,
  intro:
    "I design and build production-ready mobile apps with React Native, Expo, Flutter and Firebase — and custom POS systems and websites for restaurants.",
  about: [
    "I'm a cross-platform mobile developer with 5+ years of shipping real products — booking marketplaces, ride-hailing, food delivery, telemedicine, music streaming and restaurant POS systems.",
    "Alongside my full-time work I build restaurant systems on demand — a POS with receipt printing and admin settings, plus a customer website for ordering. Two restaurants run on them every day.",
    "I care about the details users feel: smooth animations, fast screens, offline support and clean, scalable code that teams can keep building on. I've also led a remote development team, so I'm comfortable owning a feature end-to-end.",
  ],
  stats: [
    { value: "5+", label: "Years building apps" },
    { value: "14+", label: "Apps built from scratch" },
    { value: "4", label: "Companies" },
  ],
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  /** Platform label shown on the card */
  platform: string;
  /** Live links — fill these in when available */
  links?: { appStore?: string; playStore?: string; web?: string; github?: string };
  /** Extra store buttons, e.g. a second (provider) app */
  extraLinks?: { label: string; href: string; store: "apple" | "play" | "web" }[];
  /** Screenshot paths inside /public, e.g. "/projects/freshpass-1.png" */
  screenshots?: string[];
  /** Two colours for the placeholder phone screen (until screenshots are added) */
  colors: [string, string];
  featured?: boolean;
  web?: boolean;
};

export const projects: Project[] = [
  {
    name: "Fresh Pass",
    tagline: "Beauty & salon booking marketplace",
    description:
      "A two-sided app for customers and salons: subscription plans, an AI receptionist that books in chat, AI hairstyle try-on, in-app payments, staff calendars and a full business dashboard.",
    tech: ["React Native", "Expo", "TypeScript", "Stripe", "Push Notifications"],
    platform: "iOS · Android",
    links: {
      appStore: "https://apps.apple.com/us/app/fresh-pass/id6758720531",
      playStore: "https://play.google.com/store/apps/details?id=com.freshpass",
    },
    screenshots: ["/projects/freshpass-1.jpg", "/projects/freshpass-2.jpg"],
    colors: ["#0f3d2e", "#1f7a55"],
    featured: true,
  },
  {
    name: "Rush on Demand",
    tagline: "Home services marketplace — customer & provider apps",
    description:
      "Two apps for US home services like plumbing, electrical and cleaning. Customers request a job, track their provider live on the map and pay in-app; providers accept jobs, navigate with a live ETA and manage team earnings.",
    tech: ["React Native", "TypeScript", "Google Maps", "Live Tracking", "Payments"],
    platform: "iOS · Android",
    links: {
      appStore: "https://apps.apple.com/us/app/rush-on-demand/id6759972358",
      playStore: "https://play.google.com/store/apps/details?id=com.rushondemand.customer",
    },
    extraLinks: [
      { label: "Provider · App Store", href: "https://apps.apple.com/us/app/rush-on-demand-provider/id6760018687", store: "apple" },
      { label: "Provider · Google Play", href: "https://play.google.com/store/apps/details?id=com.rushondemand.provider", store: "play" },
    ],
    screenshots: ["/projects/rush-1.jpg", "/projects/rush-2.jpg"],
    colors: ["#0b1f3a", "#2563eb"],
    featured: true,
  },
  {
    name: "Brovo Bites",
    tagline: "Restaurant website + POS system · freelance, live",
    description:
      "A complete restaurant system I delivered as a freelancer, live and used every day: a customer website with the full menu, deals and WhatsApp ordering, and a POS with receipt printing, staff logins and an admin panel full of settings.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Receipt Printing", "Vercel"],
    platform: "Web · POS",
    links: { web: "https://brovobites.com" },
    extraLinks: [{ label: "POS system", href: "https://pos.brovobites.com", store: "web" }],
    screenshots: ["/projects/brovobites-web.jpg"],
    colors: ["#2b0a06", "#dc2626"],
    featured: true,
    web: true,
  },
  {
    name: "Sajji Darbar",
    tagline: "Restaurant POS + customer website · freelance, live",
    description:
      "Built on the owner's request and running live in the restaurant: an offline-first POS with receipt printing, multi-branch management, inventory, staff roles and automated owner reports, plus a customer website with the full menu and WhatsApp ordering.",
    tech: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS", "Vercel"],
    platform: "Web · POS",
    links: { web: "https://sajji-darbar-menu.vercel.app/" },
    extraLinks: [{ label: "POS system", href: "https://sajji-darbar.vercel.app/", store: "web" }],
    screenshots: ["/projects/sajjidarbar-web.jpg"],
    colors: ["#2a1a05", "#ca8a04"],
    featured: true,
    web: true,
  },
  {
    name: "Ranchers Cafe",
    tagline: "Restaurant ordering app",
    description:
      "Burger and fast-food ordering for a restaurant chain: menu by category, cart with coupon codes, checkout and one-tap reorder from order history.",
    tech: ["React Native", "Redux", "REST APIs"],
    platform: "iOS · Android",
    links: { playStore: "https://play.google.com/store/apps/details?id=com.ranchers.customer" },
    screenshots: ["/projects/ranchers-1.jpg", "/projects/ranchers-2.jpg"],
    colors: ["#2a1a05", "#d97706"],
    featured: true,
  },
  {
    name: "Corrsy",
    tagline: "Interactive e-learning for school students",
    description:
      "Chapter-by-chapter video lessons for the Iraqi school curriculum, a quiz after every lecture, and points and prizes for top students — a fully Arabic, right-to-left app.",
    tech: ["React Native", "Video Lessons", "Quizzes", "Arabic / RTL"],
    platform: "iOS · Android",
    links: {
      appStore: "https://apps.apple.com/app/id1587328977",
      playStore: "https://play.google.com/store/apps/details?id=com.corrsy",
    },
    screenshots: ["/projects/corrsy-1.jpg", "/projects/corrsy-2.jpg"],
    colors: ["#1e1b4b", "#6d28d9"],
    featured: true,
  },
  {
    name: "Lotpix",
    tagline: "Vehicle photography for car dealerships",
    description:
      "Pick a dealership and a vehicle by VIN, follow a shot-by-shot photo checklist with an on-screen camera guide, then upload the whole set in one go.",
    tech: ["React Native", "Custom Camera", "Upload Queue"],
    platform: "Android",
    links: { playStore: "https://play.google.com/store/apps/details?id=com.lopstrick" },
    screenshots: ["/projects/lotpix-1.jpg", "/projects/lotpix-2.jpg"],
    colors: ["#0c1f3a", "#1e5aa8"],
    featured: true,
  },
  {
    name: "Stampbox",
    tagline: "Marketplace for stamp collectors",
    description:
      "A digital home for philatelists: trade, buy, sell and auction stamps, post bounties for rare ones, and earn and spend Trading Coins through an in-app wallet.",
    tech: ["React Native", "Marketplace", "Auctions", "In-App Wallet"],
    platform: "iOS · Android",
    links: {
      appStore: "https://apps.apple.com/app/id6451318819",
      playStore: "https://play.google.com/store/apps/details?id=com.stampbox",
    },
    screenshots: ["/projects/stampbox-market.jpg", "/projects/stampbox-wallet.jpg"],
    colors: ["#2b0a0e", "#b91c1c"],
    featured: true,
  },
  {
    name: "Deliver It Mini",
    tagline: "Ride-hailing & parcel delivery app",
    description:
      "Real-time driver tracking on Google Maps, ride and parcel requests, live trip status and separate rider / driver experiences.",
    tech: ["React Native", "Google Maps", "Firebase", "MobX"],
    platform: "iOS · Android",
    colors: ["#3b1d0b", "#ea580c"],
  },
  {
    name: "Spin Music",
    tagline: "Music streaming app",
    description:
      "Background audio playback, playlists, search and a smooth player experience with lock-screen controls.",
    tech: ["React Native", "Audio Playback", "Redux"],
    platform: "iOS · Android",
    colors: ["#1a0b2e", "#7c3aed"],
  },
  {
    name: "Digital Hospital",
    tagline: "Telemedicine in your pocket",
    description:
      "Video consultations, appointment booking, medicine reminders, report storage, chat and medicine purchases — a complete digital clinic for patients.",
    tech: ["React Native", "WebRTC", "Firebase", "Cloud Functions"],
    platform: "iOS · Android",
    colors: ["#06302e", "#0d9488"],
  },
  {
    name: "Trip Trader",
    tagline: "Trade hunting & fishing trips",
    description:
      "A marketplace where hunters and anglers trade trips with each other — trip listings, trade offers, ratings and push notifications.",
    tech: ["React Native", "Firebase"],
    platform: "iOS · Android",
    colors: ["#0b2e1f", "#16a34a"],
  },
  {
    name: "Lifn",
    tagline: "Cross-platform mobile app",
    description:
      "A production React Native app built at Ikonic Solution — from the first screen through to store release.",
    tech: ["React Native"],
    platform: "iOS · Android",
    colors: ["#1e1b4b", "#6366f1"],
  },
  {
    name: "AudioBook",
    tagline: "Audiobook player",
    description: "Audiobook listening app built in Flutter.",
    tech: ["Flutter", "Dart"],
    platform: "iOS · Android",
    colors: ["#082f49", "#0284c7"],
  },
  {
    name: "Food Delivery",
    tagline: "Restaurant app with multiple themes",
    description: "One codebase that re-skins for different restaurant brands.",
    tech: ["React Native", "Theming"],
    platform: "iOS · Android",
    colors: ["#3b0a0a", "#f97316"],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  projects: string[];
  note?: string;
};

export const experience: Job[] = [
  {
    company: "Ikonic Solution",
    role: "Senior React Native Developer",
    period: "Aug 2025 — Present",
    location: "Islamabad",
    projects: ["Fresh Pass", "Lifn", "Rush on Demand"],
  },
  {
    company: "Freelance",
    role: "Full Stack Developer — Restaurant Systems",
    period: "Alongside full-time work",
    location: "Islamabad",
    projects: ["Brovo Bites", "Sajji Darbar"],
    note: "POS systems and customer websites built on demand for restaurants — receipt printing, admin settings, menus and ordering. Both are live and used every day.",
  },
  {
    company: "Codistan Venture",
    role: "Cross Platform Mobile App Developer",
    period: "Jul 2024 — Aug 2025",
    location: "Islamabad",
    projects: ["Lotpix", "AudioBook (Flutter)", "Ranchers Cafe"],
  },
  {
    company: "Pixarsart Studios",
    role: "Cross Platform Mobile App Developer",
    period: "Jun 2023 — Jun 2024",
    location: "Lahore",
    projects: ["Spin Music", "Stampbox"],
  },
  {
    company: "Hactric Solutions (Pvt) Ltd",
    role: "Mobile App Developer → Remote Team Lead",
    period: "Jun 2021 — Mar 2025",
    location: "Islamabad → Remote",
    projects: ["Deliver It Mini", "Food Delivery", "Trip Trader", "Corrsy"],
    note: "Worked onsite in Islamabad as a developer from 2021, then led the company's mobile team remotely from 2023.",
  },
];

export const education = {
  degree: "BS in Information Technology",
  school: "International Islamic University Islamabad",
  period: "2016 — 2020",
};

export const languages = [
  { name: "English", level: "Professional working" },
  { name: "Urdu", level: "Full professional" },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Mobile",
    items: ["React Native", "Expo", "Flutter", "TypeScript", "JavaScript", "Redux", "MobX"],
  },
  {
    title: "Backend & Data",
    items: ["Firebase", "Firebase Admin", "Cloud Functions", "Supabase", "MongoDB", "REST APIs"],
  },
  {
    title: "Features",
    items: ["Google Maps", "WebRTC", "Stripe Payments", "Push Notifications", "Offline-first", "Animations"],
  },
  {
    title: "Ship & Tools",
    items: ["App Store", "Google Play", "EAS / OTA Updates", "Xcode", "Android Studio", "GitHub", "Next.js", "Tailwind CSS"],
  },
];

export const marquee = [
  "React Native",
  "Expo",
  "TypeScript",
  "Flutter",
  "Firebase",
  "Next.js",
  "WebRTC",
  "Google Maps",
  "Stripe",
  "Redux",
  "MobX",
  "Supabase",
];
