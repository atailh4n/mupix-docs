const baseURL = "https://mupix.dev"; // update when you have a domain

const routes = {
  "/changelog": true,
  "/roadmap": true,
};

// Import and set font for each variant
import { Geist } from "next/font/google";
import { Geist_Mono } from "next/font/google";

const heading = Geist({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Geist({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const label = Geist({
  variable: "--font-label",
  subsets: ["latin"],
  display: "swap",
});

const code = Geist_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

const fonts = {
  heading: heading,
  body: body,
  label: label,
  code: code,
};

const style = {
  theme: "dark",
  neutral: "slate",
  brand: "orange",
  accent: "cyan",
  solid: "contrast",
  solidStyle: "flat",
  border: "conservative",
  surface: "translucent",
  transition: "all",
  scaling: "100",
};

const dataStyle = {
  variant: "gradient",
  mode: "categorical",
  height: 24,
  axis: {
    stroke: "var(--neutral-alpha-weak)",
  },
  tick: {
    fill: "var(--neutral-on-background-weak)",
    fontSize: 11,
    line: false,
  },
};

const layout = {
  header: {
    width: 200,
  },
  body: {
    width: 200,
  },
  sidebar: {
    width: 17,
    collapsible: false,
  },
  content: {
    width: 44,
  },
  sideNav: {
    width: 17,
  },
  footer: {
    width: 72,
  },
};

const effects = {
  mask: {
    cursor: false,
    x: 50,
    y: 0,
    radius: 100,
  },
  gradient: {
    display: true,
    x: 50,
    y: 0,
    width: 100,
    height: 100,
    tilt: 0,
    colorStart: "brand-background-strong",
    colorEnd: "static-transparent",
    opacity: 30,
  },
  dots: {
    display: false,
    size: 2,
    color: "brand-on-background-weak",
    opacity: 20,
  },
  lines: {
    display: false,
    color: "neutral-alpha-weak",
    opacity: 100,
  },
  grid: {
    display: false,
    color: "neutral-alpha-weak",
    opacity: 100,
  },
};

const social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/atailh4n/mupix",
  },
];

const schema = {
  logo: "",
  type: "Organization",
  name: "MUPIX",
  description:
    "MUPIX is an educational operating system for x86 (i386) — designed to be simple, modular, and easy to understand.",
  email: "",
  locale: "en_US",
};

const meta = {
  home: {
    title: `Docs – ${schema.name}`,
    description: schema.description,
    path: "/",
    image:
      "/api/og/generate?title=MUPIX+Docs&description=An+educational+x86+operating+system",
  },
  roadmap: {
    title: `Roadmap – ${schema.name}`,
    description: schema.description,
    path: "/roadmap",
    image: "/api/og/generate?title=MUPIX+Roadmap",
  },
  changelog: {
    title: `Changelog – ${schema.name}`,
    description: schema.description,
    path: "/changelog",
    image: "/api/og/generate?title=MUPIX+Changelog",
  },
};

export {
  dataStyle,
  effects,
  style,
  layout,
  baseURL,
  social,
  schema,
  meta,
  routes,
  fonts,
};
