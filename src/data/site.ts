export const brand = {
  name: "SAIA Wellness",
  tagline: "Pilates & Gym · Bali",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/classes", label: "Classes" },
  { href: "/gym", label: "Gym" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

// Terms are reference material, not a destination: footer only.
export const footerNav = [...nav, { href: "/terms", label: "Terms" }] as const;

export const instagram = {
  handle: "@saiapilates.bali",
  url: "https://www.instagram.com/saiapilates.bali",
};

export const gymWhatsApp = "https://wa.me/qr/LCHIPVSX6Y57P1";

export const studios = [
  {
    name: "Renon",
    booking: "https://saiapilatesrenon.rezerv.co",
    whatsapp: "https://wa.me/qr/FW5TKROMKZWJG1",
  },
  {
    name: "Umalas",
    booking: "https://saiapilatesumalas.rezerv.co",
    whatsapp: "https://wa.me/qr/KNZBNEAG4BMYI1",
  },
  {
    name: "Gatsu",
    booking: "https://saiapilatesgatsu.rezerv.co",
    whatsapp: "https://wa.me/6285142912265",
  },
  {
    name: "Jimbaran",
    booking: "https://saiapilatesjimbaran.rezerv.co",
    whatsapp: "https://wa.me/6281216720548",
  },
] as const;

export const hashtags = ["#saiawellness", "#saiapilates", "#saiastudio"];

export const classTypes = [
  {
    title: "1 on 1 Private",
    image: "/images/private.webp",
    lines: ["One room, one instructor, one client.", "It's all about you."],
    note: "Contact admin",
    href: "/contact",
  },
  {
    title: "Semi Private",
    image: "/images/semi-private.webp",
    lines: ["One room, one instructor, two clients.", "Perfect with a friend or partner."],
    note: "Contact admin",
    href: "/contact",
  },
  {
    title: "Group",
    image: "/images/contact.webp",
    lines: ["6–7 Reformer beds.", "Beginner to intermediate, all welcome."],
    note: "Book a class",
    href: "#book",
  },
] as const;

export type SignatureClass = { name: string; tags: string[]; line: string };

export const signatureClasses: SignatureClass[] = [
  {
    name: "Flow",
    tags: ["Beginner friendly", "Pre natal friendly"],
    line: "Classical meets contemporary. The Pilates essentials.",
  },
  {
    name: "Control",
    tags: ["Not for pre natal"],
    line: "Control, balance and deep core. Muscles you didn't know you had.",
  },
  {
    name: "Mom & Bubba",
    tags: ["Beginner friendly", "Pre & post natal"],
    line: "Bring your little ones. Dads welcome too!",
  },
  {
    name: "Strong",
    tags: ["Not for beginners"],
    line: "Heavier load, tons of progressions. Work it till you can't.",
  },
  {
    name: "Stretch & Mobility",
    tags: ["Beginner friendly", "Pre natal friendly"],
    line: "Loaded stretching and breathing. Perfect for recovery.",
  },
  {
    name: "The Classics",
    tags: ["Beginner friendly", "Pre natal friendly"],
    line: "The original practice: fluidity, deep strength and control.",
  },
  {
    name: "Intermediate / Advance",
    tags: ["Min. 20 Reformer sessions", "Not for pre natal"],
    line: "Little rest, flowing sets, challenging progressions.",
  },
  {
    name: "Essentials",
    tags: ["Beginner friendly", "45 min"],
    line: "Shorter, more affordable, same great quality.",
  },
];

export const memberships = [
  { label: "Daily", price: "100k" },
  { label: "Monthly", price: "499k" },
  { label: "3 Months", price: "1,050k" },
];

export const personalTraining = [
  {
    tier: "Junior PT · Kadek & Fitri",
    rows: [
      { label: "Intro (2 sessions)", price: "600k" },
      { label: "1 Session", price: "450k" },
      { label: "5 Sessions", price: "2,125k" },
      { label: "10 Sessions", price: "4,000k" },
    ],
  },
  {
    tier: "Senior PT · Upa",
    rows: [
      { label: "Intro (2 sessions)", price: "700k" },
      { label: "1 Session", price: "500k" },
      { label: "5 Sessions", price: "2,375k" },
      { label: "10 Sessions", price: "4,500k" },
    ],
  },
];

export const semiPrivateTraining = [
  {
    tier: "Junior PT · Kadek & Fitri",
    rows: [
      { label: "1 Session", price: "700k" },
      { label: "5 Sessions", price: "3,250k" },
      { label: "10 Sessions", price: "6,000k" },
    ],
  },
  {
    tier: "Senior PT · Upa",
    rows: [
      { label: "1 Session", price: "800k" },
      { label: "5 Sessions", price: "3,750k" },
      { label: "10 Sessions", price: "7,000k" },
    ],
  },
];

export const packageTerms = [
  "Packages are non-refundable.",
  "Valid for one person only. Semi Private is valid for one couple.",
  "Cancel at least 12 hours before class, or the session is deducted.",
  "Last-minute group class changes carry a 100k fee.",
];

export const freezeRules = [
  { pkg: "4 Sessions", freeze: "1 freeze · 14 days" },
  { pkg: "8 Sessions", freeze: "1 freeze · 30 days" },
  { pkg: "10 Sessions", freeze: "1 freeze · 30 days" },
  { pkg: "20 Sessions", freeze: "2 freezes · 60 days" },
];
