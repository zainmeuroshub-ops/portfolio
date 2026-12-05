import type { LogoKey } from "@/components/ui/TechLogo";

/**
 * AI Knowledge Hub — tool summaries and comparison data.
 * Educational overview, written conservatively: AI products change quickly, and
 * features, models, limits and pricing vary by plan, region and version.
 * Deep content for each tool lives in ./tool-details.ts (loaded on demand).
 */

export type AIToolCategory =
  | "General assistant"
  | "Coding agent"
  | "Agentic IDE"
  | "AI code editor"
  | "Code assistant"
  | "Answer engine"
  | "Open-weight models"
  | "App builder"
  | "UI generator";

export interface AITool {
  id: string;
  name: string;
  company: string;
  category: AIToolCategory;
  /** Official mark from Simple Icons. Omitted when no official asset is available — a neutral monogram is shown instead. */
  logo?: LogoKey;
  monogram: string;
  /** accent for the card glow and monogram */
  accent: string;
  url: string;
  intro: string;
  bestFor: string;
  compare: {
    bestUse: string;
    coding: string;
    research: string;
    longContext: string;
    workflow: string;
    promptTip: string;
    integrations: string;
  };
}

export const hubDisclaimer =
  "Educational overview for developers. AI tools change quickly. Features, models, usage limits and pricing depend on plan, region and version. Check each tool's official documentation before relying on a capability.";

export const aiTools: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    company: "OpenAI",
    category: "General assistant",
    monogram: "GPT",
    accent: "#10A37F",
    url: "https://chatgpt.com",
    intro: "OpenAI's conversational assistant for writing, analysis, coding help and everyday questions, with optional tools such as web search, file analysis and image generation.",
    bestFor: "General-purpose help: drafting, explaining concepts, quick code snippets and analysing uploaded files.",
    compare: {
      bestUse: "General Q&A, writing, explaining code, brainstorming",
      coding: "Good for snippets, explanations and debugging help in chat",
      research: "Web search available (plan-dependent)",
      longContext: "Handles long documents and files; limits vary by model and plan",
      workflow: "Chat-based; paste code or upload files",
      promptTip: "Give a role, the goal and the output format up front",
      integrations: "Web, desktop and mobile apps; API via the OpenAI platform",
    },
  },
  {
    id: "codex",
    name: "OpenAI Codex",
    company: "OpenAI",
    category: "Coding agent",
    monogram: "CX",
    accent: "#10A37F",
    url: "https://openai.com/codex",
    intro: "OpenAI's software-engineering agent. It can work on coding tasks in a sandboxed environment and is available through several surfaces, including a command-line tool and editor integrations.",
    bestFor: "Delegating well-scoped coding tasks such as features, fixes and tests, then reviewing the proposed changes.",
    compare: {
      bestUse: "Delegated, well-scoped coding tasks",
      coding: "Agentic: reads code, edits files, runs commands in a sandbox",
      research: "Focused on code, not general research",
      longContext: "Works across a repository rather than a single paste",
      workflow: "CLI, IDE extension and cloud tasks (availability varies)",
      promptTip: "Describe the task, acceptance criteria and how to test it",
      integrations: "GitHub repositories; project instructions via AGENTS.md",
    },
  },
  {
    id: "antigravity",
    name: "Google Antigravity",
    company: "Google",
    category: "Agentic IDE",
    monogram: "AG",
    accent: "#4285F4",
    url: "https://antigravity.google",
    intro: "Google's agent-first development environment. Alongside a familiar editor, it lets AI agents plan and carry out tasks across the editor, terminal and browser, and report their work as reviewable artifacts.",
    bestFor: "Experimenting with agent-driven development where you supervise several tasks and review plans and results.",
    compare: {
      bestUse: "Supervising AI agents on development tasks",
      coding: "Agentic: plans, edits, runs and verifies changes",
      research: "Can use a browser for verification; not a research tool",
      longContext: "Works at project level",
      workflow: "Desktop IDE with an agent management view",
      promptTip: "Ask for a plan first, review it, then let the agent execute",
      integrations: "Gemini models; other model options depend on availability",
    },
  },
  {
    id: "claude",
    name: "Claude",
    company: "Anthropic",
    category: "General assistant",
    logo: "claude",
    monogram: "CL",
    accent: "#D97757",
    url: "https://claude.ai",
    intro: "Anthropic's AI assistant for writing, analysis, research and coding, known for careful reasoning and working well with long documents.",
    bestFor: "Long-document analysis, structured writing, code explanation and thoughtful reviews.",
    compare: {
      bestUse: "Analysis, writing, reasoning over long inputs, code help",
      coding: "Strong for explaining, writing and reviewing code in chat",
      research: "Web search available (plan-dependent)",
      longContext: "Large context window; well suited to long files",
      workflow: "Chat with Projects for shared context; artifacts for outputs",
      promptTip: "Use XML-style tags to separate instructions, context and examples",
      integrations: "Web, desktop and mobile apps; API; connectors (plan-dependent)",
    },
  },
  {
    id: "claude-code",
    name: "Claude Code",
    company: "Anthropic",
    category: "Coding agent",
    logo: "claude",
    monogram: "CC",
    accent: "#D97757",
    url: "https://www.anthropic.com/claude-code",
    intro: "Anthropic's agentic coding tool. It works directly in your project, reading the codebase, editing files and running commands from the terminal and supported editors.",
    bestFor: "Multi-file changes in an existing codebase, with you approving edits and commands.",
    compare: {
      bestUse: "Changes across an existing codebase",
      coding: "Agentic: explores, edits files, runs tests and commands",
      research: "Can look things up while coding; focused on software work",
      longContext: "Explores the repository instead of needing pasted code",
      workflow: "Terminal-first, plus editor integrations",
      promptTip: "Keep project rules in CLAUDE.md; ask it to plan before large edits",
      integrations: "Git, MCP servers, hooks and editor extensions",
    },
  },
  {
    id: "gemini",
    name: "Google Gemini",
    company: "Google",
    category: "General assistant",
    logo: "gemini",
    monogram: "GM",
    accent: "#8E75B2",
    url: "https://gemini.google.com",
    intro: "Google's AI assistant and model family, available on the web and mobile and integrated across Google products.",
    bestFor: "Everyday assistance, long inputs and work that lives in the Google ecosystem.",
    compare: {
      bestUse: "General help, long inputs, Google Workspace tasks",
      coding: "Good for code help in chat; Gemini models also power coding tools",
      research: "Search grounding and research features (plan-dependent)",
      longContext: "Very large context windows on some models",
      workflow: "Chat on web and mobile; also available via API",
      promptTip: "Attach the relevant files or docs and state the exact deliverable",
      integrations: "Google Workspace and other Google products (plan-dependent)",
    },
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    company: "GitHub",
    category: "Code assistant",
    logo: "copilot",
    monogram: "CP",
    accent: "#8B5CF6",
    url: "https://github.com/features/copilot",
    intro: "GitHub's AI pair programmer: inline code suggestions and chat inside popular editors, plus agent features for larger tasks.",
    bestFor: "Day-to-day coding in your editor: completions, quick explanations and small refactors.",
    compare: {
      bestUse: "In-editor completions and chat",
      coding: "Inline suggestions, chat and agent mode",
      research: "Limited, focused on code",
      longContext: "Uses open files and workspace context",
      workflow: "Lives inside VS Code, JetBrains IDEs and others",
      promptTip: "Write a clear comment or function signature before asking",
      integrations: "GitHub, pull requests and supported IDEs; model choice varies by plan",
    },
  },
  {
    id: "cursor",
    name: "Cursor",
    company: "Anysphere",
    category: "AI code editor",
    logo: "cursor",
    monogram: "CU",
    accent: "#94A3B8",
    url: "https://cursor.com",
    intro: "An AI-first code editor built on the VS Code foundation, combining predictive completions, codebase-aware chat and an agent that can edit across files.",
    bestFor: "Developers who want AI deeply built into the editor, with codebase-wide context.",
    compare: {
      bestUse: "AI-native editing with codebase context",
      coding: "Completions, chat and multi-file agent edits",
      research: "Limited, focused on code",
      longContext: "Indexes the codebase for relevant context",
      workflow: "Desktop editor (VS Code-compatible extensions)",
      promptTip: "Reference specific files and keep project rules in the rules files",
      integrations: "Multiple model providers; MCP support",
    },
  },
  {
    id: "perplexity",
    name: "Perplexity",
    company: "Perplexity AI",
    category: "Answer engine",
    logo: "perplexity",
    monogram: "PX",
    accent: "#1FB8CD",
    url: "https://www.perplexity.ai",
    intro: "An AI answer engine that searches the web and responds with cited sources, so you can check where information came from.",
    bestFor: "Research with sources: comparing libraries, finding documentation and checking recent information.",
    compare: {
      bestUse: "Researching with citations",
      coding: "Useful for finding docs and examples; not an IDE tool",
      research: "Core strength; answers cite their sources",
      longContext: "Accepts file uploads; limits vary by plan",
      workflow: "Search-style questions and follow-ups",
      promptTip: "Ask precise questions and open the cited sources to verify",
      integrations: "Web, desktop and mobile apps; API",
    },
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    company: "DeepSeek",
    category: "Open-weight models",
    logo: "deepseek",
    monogram: "DS",
    accent: "#5786FE",
    url: "https://www.deepseek.com",
    intro: "An AI company that publishes open-weight language and reasoning models, alongside a chat app and a developer API.",
    bestFor: "Reasoning-heavy tasks, cost-conscious API use and teams that want open-weight models they can host.",
    compare: {
      bestUse: "Reasoning tasks; self-hostable open-weight models",
      coding: "Capable code generation and explanation",
      research: "Basic web search in the chat app",
      longContext: "Depends on the model version",
      workflow: "Chat app, API, or self-hosted weights",
      promptTip: "For reasoning models, state the problem clearly and let it think",
      integrations: "API compatible with common SDK formats",
    },
  },
  {
    id: "grok",
    name: "Grok",
    company: "xAI",
    category: "General assistant",
    monogram: "GK",
    accent: "#94A3B8",
    url: "https://grok.com",
    intro: "xAI's AI assistant, available as a standalone app and inside X, with web search and access to public posts on X.",
    bestFor: "General questions and following current conversations and trends on X.",
    compare: {
      bestUse: "General Q&A and current topics on X",
      coding: "General code help in chat",
      research: "Web and X search",
      longContext: "Depends on the model version",
      workflow: "Chat on web, mobile and within X",
      promptTip: "Ask for sources when the topic is current or contested",
      integrations: "X platform; API via xAI",
    },
  },
  {
    id: "replit",
    name: "Replit AI",
    company: "Replit",
    category: "App builder",
    logo: "replit",
    monogram: "RP",
    accent: "#F26207",
    url: "https://replit.com",
    intro: "Replit's browser-based development platform with an AI agent that can build, run and deploy apps from natural-language descriptions.",
    bestFor: "Fast prototypes and small apps that you want to build and host in one place.",
    compare: {
      bestUse: "Prototyping and deploying apps from the browser",
      coding: "Agent builds and edits apps; full cloud IDE available",
      research: "Not a research tool",
      longContext: "Works within the project",
      workflow: "Browser-based IDE with hosting",
      promptTip: "Describe the app's users, core features and data first",
      integrations: "Built-in hosting, databases and secrets management",
    },
  },
  {
    id: "lovable",
    name: "Lovable",
    company: "Lovable",
    category: "App builder",
    monogram: "LV",
    accent: "#EC4899",
    url: "https://lovable.dev",
    intro: "An AI app builder that turns chat prompts into working web applications you can edit, sync to GitHub and publish.",
    bestFor: "Quickly building MVPs and internal tools from a description, then refining them in conversation.",
    compare: {
      bestUse: "MVPs and web app prototypes from chat",
      coding: "Generates full web apps; code can be exported or synced",
      research: "Not a research tool",
      longContext: "Works within the project",
      workflow: "Chat-driven builder with live preview",
      promptTip: "Build one feature at a time and describe the UI precisely",
      integrations: "GitHub sync; Supabase backend integration",
    },
  },
  {
    id: "v0",
    name: "v0",
    company: "Vercel",
    category: "UI generator",
    logo: "v0",
    monogram: "v0",
    accent: "#94A3B8",
    url: "https://v0.app",
    intro: "Vercel's AI builder for generating React and Next.js interfaces and apps from prompts, with one-step deployment to Vercel.",
    bestFor: "Generating UI components and pages in the React / Tailwind ecosystem.",
    compare: {
      bestUse: "React / Next.js UI and app generation",
      coding: "Produces React components, typically with Tailwind CSS",
      research: "Not a research tool",
      longContext: "Works within the generated project",
      workflow: "Chat with live preview; copy code or deploy",
      promptTip: "Describe layout, states and responsive behaviour explicitly",
      integrations: "Vercel deployment; code can be added to existing projects",
    },
  },
];

export const compareRows: { key: keyof AITool["compare"]; label: string }[] = [
  { key: "bestUse", label: "Best use case" },
  { key: "coding", label: "Coding capability" },
  { key: "research", label: "Research capability" },
  { key: "longContext", label: "Long-context usefulness" },
  { key: "workflow", label: "Developer workflow" },
  { key: "promptTip", label: "Prompting tip" },
  { key: "integrations", label: "Available integrations" },
];
