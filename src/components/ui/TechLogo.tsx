import type { LucideIcon } from "lucide-react";
import {
  Archive,
  ArrowLeftRight,
  BrainCircuit,
  Box,
  Braces,
  Cloud,
  Code2,
  DatabaseZap,
  Droplets,
  KeyRound,
  LayoutDashboard,
  LayoutTemplate,
  Lock,
  MessagesSquare,
  Palette,
  Plug,
  RefreshCw,
  Route,
  Sparkles,
  SquareTerminal,
  Table2,
  Workflow,
  Zap,
} from "lucide-react";
import {
  siAnthropic,
  siClaude,
  siCursor,
  siDeepseek,
  siGithubcopilot,
  siGooglegemini,
  siPerplexity,
  siReplit,
  siV0,
  siApollographql,
  siBootstrap,
  siCss,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGraphql,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siMongodb,
  siMongoose,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siNumpy,
  siOpenapiinitiative,
  siPandas,
  siPostgresql,
  siPostman,
  siPwa,
  siPydantic,
  siPython,
  siReact,
  siRedux,
  siShopify,
  siSqlalchemy,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siWebpack,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

type SimpleIcon = { title: string; hex: string; path: string };

/**
 * Official marks come from Simple Icons (brand-accurate paths and colours).
 * Where no official mark is available — AWS, Amazon S3 and VS Code were removed
 * from Simple Icons at the trademark owners' request — or the item is a concept
 * rather than a product, a neutral Lucide icon is used instead of an imitation logo.
 */
const brands = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  redux: siRedux,
  mui: siMui,
  tailwind: siTailwindcss,
  html5: siHtml5,
  css: siCss,
  bootstrap: siBootstrap,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  fastapi: siFastapi,
  graphql: siGraphql,
  apollo: siApollographql,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  supabase: siSupabase,
  mongoose: siMongoose,
  shopify: siShopify,
  wordpress: siWordpress,
  woocommerce: siWoocommerce,
  pydantic: siPydantic,
  sqlalchemy: siSqlalchemy,
  pandas: siPandas,
  numpy: siNumpy,
  git: siGit,
  github: siGithub,
  npm: siNpm,
  webpack: siWebpack,
  docker: siDocker,
  postman: siPostman,
  vercel: siVercel,
  threejs: siThreedotjs,
  jwt: siJsonwebtokens,
  swagger: siSwagger,
  openapi: siOpenapiinitiative,
  pwa: siPwa,
  // AI tools (AI Knowledge Hub)
  claude: siClaude,
  anthropic: siAnthropic,
  gemini: siGooglegemini,
  copilot: siGithubcopilot,
  cursor: siCursor,
  perplexity: siPerplexity,
  deepseek: siDeepseek,
  replit: siReplit,
  v0: siV0,
} satisfies Record<string, SimpleIcon>;

const generic = {
  aws: { icon: Cloud, color: "#F59E0B" },
  s3: { icon: Archive, color: "#F59E0B" },
  vscode: { icon: Code2, color: "#2563EB" },
  rest: { icon: ArrowLeftRight, color: "#22D3EE" },
  sql: { icon: Table2, color: "#2563EB" },
  nosql: { icon: Braces, color: "#22D3EE" },
  liquid: { icon: Droplets, color: "#7AB55C" },
  cms: { icon: LayoutTemplate, color: "#8B5CF6" },
  admin: { icon: LayoutDashboard, color: "#22D3EE" },
  migrations: { icon: DatabaseZap, color: "#EC4899" },
  pyrest: { icon: Route, color: "#3776AB" },
  dataproc: { icon: Workflow, color: "#22D3EE" },
  auth: { icon: KeyRound, color: "#F59E0B" },
  genai: { icon: Sparkles, color: "#8B5CF6" },
  llm: { icon: Plug, color: "#22D3EE" },
  chatbot: { icon: MessagesSquare, color: "#EC4899" },
  aiapps: { icon: BrainCircuit, color: "#8B5CF6" },
  prompt: { icon: SquareTerminal, color: "#22D3EE" },
  r3f: { icon: Box, color: "#94A3B8" },
  offline: { icon: RefreshCw, color: "#22D3EE" },
  access: { icon: Lock, color: "#EC4899" },
  uiux: { icon: Palette, color: "#F59E0B" },
  perf: { icon: Zap, color: "#22C55E" },
} satisfies Record<string, { icon: LucideIcon; color: string }>;

export type LogoKey = keyof typeof brands | keyof typeof generic;

function luminance(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/**
 * Display colour for a logo. Very dark brand colours (Next.js, Express, Vercel…)
 * would vanish on the dark theme, so they are blended with the theme's text colour —
 * which keeps them legible in both themes without altering the mark itself.
 */
export function logoColor(key: LogoKey): string {
  if (key in brands) {
    const hex = `#${brands[key as keyof typeof brands].hex}`;
    return luminance(hex) < 0.08 ? `color-mix(in oklab, ${hex} 35%, var(--text))` : hex;
  }
  return generic[key as keyof typeof generic].color;
}

/** An accent colour usable in rgba() glows — always a plain hex. */
export function logoGlowHex(key: LogoKey): string {
  if (key in brands) {
    const hex = `#${brands[key as keyof typeof brands].hex}`;
    return luminance(hex) < 0.08 ? "#94A3B8" : hex;
  }
  return generic[key as keyof typeof generic].color;
}

export function isOfficialLogo(key: LogoKey) {
  return key in brands;
}

export function TechLogo({ logo, size = 24, className }: { logo: LogoKey; size?: number; className?: string }) {
  if (logo in brands) {
    const icon = brands[logo as keyof typeof brands];
    return (
      <svg role="img" aria-hidden viewBox="0 0 24 24" width={size} height={size} className={className} style={{ fill: logoColor(logo) }}>
        <path d={icon.path} />
      </svg>
    );
  }
  const { icon: Icon } = generic[logo as keyof typeof generic];
  return <Icon size={size} aria-hidden className={className} style={{ color: logoColor(logo) }} strokeWidth={1.8} />;
}
