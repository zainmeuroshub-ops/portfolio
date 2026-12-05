/**
 * In-depth content for each AI tool. Imported only by the tool-details panel,
 * which is loaded on demand. Written conservatively — capabilities vary by plan,
 * model version and region, and these products change often.
 */

export interface AIToolDetails {
  keyFeatures: string[];
  devUsage: string[];
  useCases: string[];
  strengths: string[];
  limitations: string[];
  beginnerTips: string[];
  advancedTips: string[];
  promptExamples: string[];
  bestPractices: string[];
  tokenTips: string[];
  betterOutput: string[];
}

const commonLimit = "Can produce confident but incorrect answers, so always verify code and facts";

export const toolDetails: Record<string, AIToolDetails> = {
  chatgpt: {
    keyFeatures: [
      "Conversational chat with follow-up questions",
      "File and image understanding",
      "Optional web search, image generation and voice (plan-dependent)",
      "Projects and custom instructions to reuse context",
    ],
    devUsage: [
      "Explain unfamiliar code or error messages",
      "Draft functions, regex, SQL queries and scripts",
      "Rubber-duck architecture decisions",
    ],
    useCases: ["Writing documentation drafts", "Turning requirements into a task list", "Learning a new library's concepts"],
    strengths: ["Versatile across writing, analysis and code", "Fast iteration in conversation", "Large ecosystem and broad availability"],
    limitations: [commonLimit, "Doesn't see your whole codebase unless you provide it", "Features and limits differ between plans"],
    beginnerTips: ["Start each chat with one clear goal", "Paste the exact error message, not a paraphrase", "Ask it to explain its answer step by step when learning"],
    advancedTips: ["Use custom instructions for your stack and style", "Keep a separate chat per project or topic", "Ask for trade-offs between two approaches before choosing"],
    promptExamples: [
      "Act as a senior TypeScript developer. Explain what this function does, list any bugs, and suggest a fixed version. Code: <paste>",
      "Write a PostgreSQL query that returns each customer's latest order. Tables: customers(id, name), orders(id, customer_id, created_at). Return only the SQL.",
    ],
    bestPractices: ["Give context: language, framework, versions", "Request a specific format (table, list, code only)", "Verify any library or API it mentions in official docs"],
    tokenTips: ["Paste only the relevant function, not the whole file", "Start a new chat when switching topics", "Ask for 'code only' when you don't need explanations"],
    betterOutput: ["Provide an example of the desired output", "State constraints (no new dependencies, keep existing API)", "Ask it to list assumptions it made"],
  },
  codex: {
    keyFeatures: [
      "Agent that reads code, edits files and runs commands",
      "Sandboxed task execution",
      "Command-line tool and editor integrations (availability varies)",
      "Project guidance through an AGENTS.md file",
    ],
    devUsage: ["Implement a scoped feature on a branch", "Write or fix tests", "Investigate a bug and propose a patch"],
    useCases: ["Clearing a backlog of small issues", "Adding test coverage to a module", "Mechanical refactors such as renames"],
    strengths: ["Works on the real repository, not a pasted snippet", "Can run tests to check its own work", "Produces reviewable diffs"],
    limitations: [commonLimit, "Large, vague tasks lead to sprawling changes", "Needs a working build and test setup to verify changes"],
    beginnerTips: ["Start with small, well-defined tasks", "Review every diff before merging", "Tell it the command that runs your tests"],
    advancedTips: ["Document conventions and commands in AGENTS.md", "Split epics into independent tasks", "Ask for a plan before implementation on risky changes"],
    promptExamples: [
      "Add input validation to the POST /api/contact route using the existing validation helpers. Don't add dependencies. Run the type check and tests, then summarise the changed files.",
      "Find why `formatPrice` returns NaN for empty strings, fix it, and add a unit test that covers the case.",
    ],
    bestPractices: ["Define acceptance criteria", "Keep tasks focused on one concern", "Require tests or a type check as part of done"],
    tokenTips: ["Point to the exact files or folder involved", "Avoid 'improve everything' requests", "Keep reusable rules in AGENTS.md instead of repeating them"],
    betterOutput: ["Name the files that must not change", "Ask for a short summary of what changed and why", "Give it a failing test that defines success"],
  },
  antigravity: {
    keyFeatures: [
      "Editor plus a view for managing AI agents",
      "Agents that can work across editor, terminal and browser",
      "Artifacts such as plans, task lists and screenshots for review",
      "Gemini models, with other model options depending on availability",
    ],
    devUsage: ["Delegate a feature and review the agent's plan", "Have an agent verify UI changes in a browser", "Run several independent tasks in parallel"],
    useCases: ["Prototyping features with supervision", "End-to-end checks of web UI changes", "Exploring agent-first workflows"],
    strengths: ["Built around reviewing what agents did", "Combines editing, terminal and browser verification", "Familiar editor experience"],
    limitations: [commonLimit, "A newer product, so features and availability are still evolving", "Agent autonomy needs careful review and permissions"],
    beginnerTips: ["Start with one agent on one small task", "Read the plan artifact before approving work", "Keep the scope of each task narrow"],
    advancedTips: ["Use parallel agents only for independent tasks", "Ask the agent to verify results in the browser", "Give feedback directly on its artifacts"],
    promptExamples: [
      "Plan first, don't edit yet: add a dark-mode toggle to the settings page using the existing theme context. List files you'd change and how you'll verify it.",
      "Implement the approved plan, then open the settings page in the browser and confirm the toggle persists after reload.",
    ],
    bestPractices: ["Review plans before execution", "Limit permissions for terminal commands", "Verify outputs yourself before merging"],
    tokenTips: ["Scope tasks to specific folders", "Reuse an approved plan instead of re-explaining", "Avoid running many agents on overlapping work"],
    betterOutput: ["State how success will be verified", "Mention constraints such as 'no new packages'", "Ask for screenshots or test output as evidence"],
  },
  claude: {
    keyFeatures: [
      "Large context window for long documents and code",
      "Projects for shared files and instructions",
      "Artifacts for documents, code and small apps",
      "File and image understanding; web search (plan-dependent)",
    ],
    devUsage: ["Review a long file or PR description", "Explain a complex module", "Draft technical documentation or ADRs"],
    useCases: ["Summarising specs and meeting notes", "Code review feedback", "Writing structured reports"],
    strengths: ["Careful, well-structured reasoning", "Handles long inputs well", "Follows detailed formatting instructions"],
    limitations: [commonLimit, "Usage limits depend on plan", "Doesn't see your local project unless you share it"],
    beginnerTips: ["Upload the relevant files instead of retyping them", "Ask for a specific structure (headings, table)", "Say who the audience is"],
    advancedTips: ["Separate instructions, context and examples with XML-style tags", "Use Projects to keep stable context", "Ask it to critique its own draft against your criteria"],
    promptExamples: [
      "<role>Senior code reviewer</role><task>Review the attached React component for bugs, accessibility and performance.</task><format>Numbered list, most severe first, with a fix for each.</format>",
      "Summarise this specification for a frontend developer in under 200 words, then list open questions.",
    ],
    bestPractices: ["Be explicit about format and length", "Provide examples of good output", "Ask it to flag uncertainty"],
    tokenTips: ["Keep stable context in a Project instead of re-pasting", "Ask for concise answers when that's all you need", "Start a new conversation for a new topic"],
    betterOutput: ["Explain why the task matters and who reads the result", "Give success criteria", "Ask for assumptions and open questions"],
  },
  "claude-code": {
    keyFeatures: [
      "Agentic coding in your terminal and supported editors",
      "Reads the codebase, edits files and runs commands with your approval",
      "Project memory through CLAUDE.md files",
      "Extensible with MCP servers, hooks, custom commands and subagents",
    ],
    devUsage: ["Understand an unfamiliar repository", "Implement multi-file features", "Run builds and tests, then fix failures"],
    useCases: ["Upgrading part of a codebase safely", "Adding a feature that touches several layers", "Debugging with real command output"],
    strengths: ["Explores the project itself instead of relying on pasted code", "Verifies work by running your tooling", "Permission controls over edits and commands"],
    limitations: [commonLimit, "Broad requests can lead to large diffs, so keep them scoped", "Quality depends on a working build and tests"],
    beginnerTips: ["Ask it to explain the project structure first", "Approve commands deliberately", "Commit before large changes so you can roll back"],
    advancedTips: ["Record conventions and commands in CLAUDE.md", "Use plan mode before risky changes", "Connect MCP servers for docs, issue trackers or databases"],
    promptExamples: [
      "Explore this repo and explain how authentication works. Don't change anything.",
      "Add pagination to the projects API. Keep the existing response shape for page 1, don't add dependencies, run the type check and tests, and summarise the changed files.",
    ],
    bestPractices: ["Work on a branch", "Ask for minimal changes", "Review diffs and run the app yourself"],
    tokenTips: ["Point to the relevant directory or files", "Keep reusable rules in CLAUDE.md", "Clear or compact the conversation between unrelated tasks"],
    betterOutput: ["Define 'done' (build passes, tests pass, no lint errors)", "Name what must be preserved", "Ask for a summary of changes and remaining risks"],
  },
  gemini: {
    keyFeatures: [
      "Multimodal chat with text, images and files",
      "Very large context windows on some models",
      "Research and search-grounded features (plan-dependent)",
      "Integration with Google products such as Workspace",
    ],
    devUsage: ["Analyse long logs or documents", "Ask questions about Google Cloud or Android", "Draft code and explanations"],
    useCases: ["Summarising long reports", "Working with Docs, Sheets and Gmail content", "Image and screenshot understanding"],
    strengths: ["Handles very long inputs on supported models", "Close integration with Google services", "Multimodal input"],
    limitations: [commonLimit, "Feature availability varies by plan and region", "Integrations require granting access to your Google data"],
    beginnerTips: ["Upload documents instead of summarising them yourself", "Ask for a specific deliverable", "Check linked sources for factual answers"],
    advancedTips: ["Use long context for whole-document analysis", "Combine with Workspace data where permitted", "Try the API for automation"],
    promptExamples: [
      "Here's our 40-page API spec. List every endpoint with method, path and auth requirement as a table.",
      "Compare these two error logs and identify the first divergent event.",
    ],
    bestPractices: ["Be clear about which file or section to focus on", "Ask for citations when using search", "Review permissions before connecting accounts"],
    tokenTips: ["Large context isn't free, so still trim irrelevant material", "Ask targeted questions about long documents", "Reuse uploaded files within a conversation"],
    betterOutput: ["Specify output format and length", "Give the audience and purpose", "Ask it to point out missing information"],
  },
  copilot: {
    keyFeatures: [
      "Inline code completions as you type",
      "Chat in the editor with workspace context",
      "Agent mode for multi-step edits (availability varies)",
      "Pull request summaries and code review features (plan-dependent)",
    ],
    devUsage: ["Complete boilerplate and repetitive code", "Ask about the open file", "Generate tests next to existing ones"],
    useCases: ["Writing CRUD handlers", "Converting code between patterns", "Explaining legacy functions"],
    strengths: ["Fits into existing editor workflows", "Low friction for small tasks", "Tight GitHub integration"],
    limitations: [commonLimit, "Suggestions follow nearby code, including its bad patterns", "Advanced features and models depend on plan"],
    beginnerTips: ["Write a descriptive function name and comment first", "Accept suggestions in small pieces", "Use chat to ask why the code works"],
    advancedTips: ["Keep relevant files open for better context", "Add repository custom instructions", "Use agent mode for well-scoped multi-file edits"],
    promptExamples: [
      "// Validate an email address; return true for valid, false otherwise. No regex backtracking issues.",
      "Write Jest tests for the selected function covering empty input, invalid input and the happy path.",
    ],
    bestPractices: ["Review every suggestion", "Keep code style consistent so suggestions match", "Don't accept secrets or credentials from suggestions"],
    tokenTips: ["Close unrelated files to keep context focused", "Ask about the selection, not the whole project", "Be specific in chat requests"],
    betterOutput: ["Provide types and interfaces first", "Show one example and ask it to follow the pattern", "Name the test framework and style"],
  },
  cursor: {
    keyFeatures: [
      "Predictive multi-line completions",
      "Chat that can reference files, folders and docs",
      "Agent that edits across multiple files",
      "Project rules to guide the AI; choice of models",
    ],
    devUsage: ["Refactor across files", "Ask questions about the whole codebase", "Generate components following existing patterns"],
    useCases: ["Renaming and restructuring modules", "Building features in an existing app", "Onboarding to a new codebase"],
    strengths: ["AI deeply integrated into the editor", "Codebase-aware context", "Familiar VS Code-style environment"],
    limitations: [commonLimit, "Large agent edits need careful review", "Usage limits depend on plan"],
    beginnerTips: ["Reference files explicitly in chat", "Review diffs before accepting", "Start with small edits"],
    advancedTips: ["Write project rules for conventions", "Use separate chats for separate tasks", "Ask for a plan before multi-file changes"],
    promptExamples: [
      "Using the pattern in components/ui/Button.tsx, create an IconButton component with size and variant props. Don't modify Button.",
      "Find every place we call fetch directly and list them. Don't change anything yet.",
    ],
    bestPractices: ["Commit before large agent edits", "Keep rules short and specific", "Run tests after accepting changes"],
    tokenTips: ["Attach only the relevant files", "Avoid whole-repo questions when one folder is enough", "Start new chats for new tasks"],
    betterOutput: ["Point to an existing example to imitate", "State what must not change", "Ask for a summary of edits"],
  },
  perplexity: {
    keyFeatures: [
      "Answers grounded in web search with cited sources",
      "Follow-up questions within a thread",
      "Deeper research modes (plan-dependent)",
      "File uploads and organised collections",
    ],
    devUsage: ["Compare libraries with sources", "Find official documentation pages", "Check recent changes or release notes"],
    useCases: ["Technology selection research", "Checking whether an API still exists", "Gathering references for a write-up"],
    strengths: ["Citations make answers verifiable", "Good for current information", "Quick research loops"],
    limitations: [commonLimit, "Sources can be outdated or low quality", "Not an environment for writing or running code"],
    beginnerTips: ["Ask specific questions", "Open the cited sources", "Prefer official docs in results"],
    advancedTips: ["Ask it to prioritise official documentation", "Request a comparison table with sources per row", "Use research modes for broader questions"],
    promptExamples: [
      "Compare Zod and Yup for validating API input in a TypeScript project. Use official docs where possible and cite sources.",
      "What changed in the latest major version of Next.js routing? Link to the official upgrade guide.",
    ],
    bestPractices: ["Verify key claims at the source", "Note the date of sources", "Use it to find docs, then read the docs"],
    tokenTips: ["One precise question beats a broad one", "Follow up in the same thread to reuse context", "Ask for a short answer with links"],
    betterOutput: ["Specify which sources to prefer", "Ask for pros and cons", "Request a summary table"],
  },
  deepseek: {
    keyFeatures: [
      "General and reasoning-focused language models",
      "Open-weight model releases that can be self-hosted",
      "Chat app and developer API",
      "API format compatible with common SDKs",
    ],
    devUsage: ["Work through algorithmic or logic problems", "Generate and explain code", "Self-host a model where data must stay in-house"],
    useCases: ["Step-by-step problem solving", "Cost-sensitive API workloads", "Research and experimentation with open weights"],
    strengths: ["Open-weight options", "Strong reasoning models", "Flexible deployment"],
    limitations: [commonLimit, "Check your organisation's data and compliance policy before sharing code", "Self-hosting large models needs significant hardware"],
    beginnerTips: ["State the problem and constraints clearly", "Ask for the final answer separately from the reasoning", "Test generated code"],
    advancedTips: ["Use reasoning models for hard problems, faster models for simple ones", "Consider self-hosting for sensitive data", "Benchmark on your own tasks"],
    promptExamples: [
      "Given an array of intervals, merge overlapping ones. Explain the approach briefly, then give a TypeScript implementation with tests.",
      "Find the bug in this recursive function and explain why it overflows the stack. Code: <paste>",
    ],
    bestPractices: ["Keep sensitive data out unless policy allows", "Verify outputs with tests", "Pick the right model for the task"],
    tokenTips: ["Reasoning models can produce long outputs, so ask for concise final answers", "Send only the relevant code", "Use cheaper models for simple tasks"],
    betterOutput: ["Give input/output examples", "State edge cases to handle", "Ask for complexity analysis"],
  },
  grok: {
    keyFeatures: [
      "Conversational assistant on web, mobile and X",
      "Web search and access to public posts on X",
      "Image understanding and generation (plan-dependent)",
      "API through xAI",
    ],
    devUsage: ["General coding questions", "Understanding discussions about tools and releases", "Drafting snippets"],
    useCases: ["Following current tech conversations", "Quick explanations", "Brainstorming"],
    strengths: ["Access to current public conversations on X", "Fast conversational answers", "Available inside X"],
    limitations: [commonLimit, "Social media content can be inaccurate, so verify claims", "Features depend on plan"],
    beginnerTips: ["Ask for sources on current topics", "Cross-check technical claims in official docs", "Be specific"],
    advancedTips: ["Use it to discover discussions, then read primary sources", "Ask for a balanced summary of viewpoints", "Use the API for automation"],
    promptExamples: [
      "Summarise what developers are saying about the latest React release, with links to the original posts and the official changelog.",
      "Explain the difference between server and client components in Next.js with a short example.",
    ],
    bestPractices: ["Separate opinion from fact", "Verify with official docs", "Ask for links"],
    tokenTips: ["Keep questions focused", "Ask for bullet summaries", "Avoid re-asking; follow up in the same thread"],
    betterOutput: ["Request sources", "Define the format", "Ask what's uncertain"],
  },
  replit: {
    keyFeatures: [
      "AI agent that builds apps from a description",
      "Browser-based IDE with run and preview",
      "Built-in hosting and deployment",
      "Databases and secrets management in the platform",
    ],
    devUsage: ["Prototype an idea quickly", "Build internal tools", "Teach or learn with a runnable environment"],
    useCases: ["MVPs and demos", "Small web apps and APIs", "Hackathon projects"],
    strengths: ["Build, run and deploy in one place", "No local setup", "Fast feedback loop"],
    limitations: [commonLimit, "Large apps need careful architecture beyond the agent's first pass", "Usage and deployment costs depend on plan"],
    beginnerTips: ["Describe users and core features first", "Build one feature at a time", "Test each step in the preview"],
    advancedTips: ["Write a short spec before prompting the agent", "Ask for a data model up front", "Export or sync code for long-term projects"],
    promptExamples: [
      "Build a task tracker for a small team: users can create tasks with title, due date and status, and filter by status. Use a simple database and a clean responsive UI.",
      "Add authentication so only signed-in users can see tasks. Don't change the existing task data model.",
    ],
    bestPractices: ["Iterate in small steps", "Keep secrets in the secrets manager", "Review generated code before going live"],
    tokenTips: ["One feature per request", "Refer to existing features by name", "Avoid restating the whole app spec each time"],
    betterOutput: ["Give acceptance criteria", "Specify the stack if you have a preference", "Ask it to explain the structure it created"],
  },
  lovable: {
    keyFeatures: [
      "Chat-to-app web application builder",
      "Live preview while you iterate",
      "GitHub sync for the generated code",
      "Supabase integration for auth and data",
    ],
    devUsage: ["Prototype a product idea", "Build an admin or internal tool", "Generate a starting point to continue in your own editor"],
    useCases: ["MVPs for validation", "Landing pages with forms", "CRUD dashboards"],
    strengths: ["Very fast from idea to working UI", "Code you can take into your own workflow", "Iterative, conversational editing"],
    limitations: [commonLimit, "Complex business logic needs careful review", "Usage limits depend on plan"],
    beginnerTips: ["Describe pages and user flows clearly", "Change one thing per message", "Use the preview to check each change"],
    advancedTips: ["Sync to GitHub and review the code", "Define the data model explicitly", "Write a short design brief first"],
    promptExamples: [
      "Create a booking dashboard with a sidebar, a calendar view and a list of upcoming bookings. Dark theme, accessible, responsive.",
      "Add a form to create a booking with validation for date, time and customer email. Keep the existing layout.",
    ],
    bestPractices: ["Keep requests small and specific", "Review auth and data rules carefully", "Test on mobile sizes"],
    tokenTips: ["Iterate feature by feature", "Refer to components by name", "Avoid 'redesign everything' requests"],
    betterOutput: ["Describe visual style with concrete examples", "List required states (loading, empty, error)", "Specify accessibility needs"],
  },
  v0: {
    keyFeatures: [
      "Generates React UI and apps from prompts",
      "Typically uses Tailwind CSS and shadcn/ui-style components",
      "Live preview and iterative editing",
      "Deploy to Vercel or copy code into an existing project",
    ],
    devUsage: ["Generate a component or page layout", "Explore design variations", "Bootstrap a Next.js app"],
    useCases: ["Dashboards and landing pages", "Forms and settings pages", "Design exploration before implementation"],
    strengths: ["Strong fit for the React / Next.js ecosystem", "Fast visual iteration", "Easy deployment path"],
    limitations: [commonLimit, "Generated code may need adapting to your design system", "Usage limits depend on plan"],
    beginnerTips: ["Describe layout, sections and states", "Iterate on one component at a time", "Copy only the parts you need"],
    advancedTips: ["Provide your design tokens and component conventions", "Ask for accessible markup and keyboard support", "Request responsive behaviour at specific breakpoints"],
    promptExamples: [
      "Create a pricing section with three tiers, a monthly/yearly toggle and a highlighted recommended plan. Responsive, accessible, Tailwind CSS.",
      "Turn this card into a reusable component with props for title, description, icon and an optional badge.",
    ],
    bestPractices: ["Match generated code to your existing components", "Check accessibility", "Remove unused code before merging"],
    tokenTips: ["Ask for one component at a time", "Reference the previous version instead of re-describing", "Request only the changed component"],
    betterOutput: ["Give exact breakpoints and states", "Share your colour and spacing tokens", "Provide a reference layout"],
  },
};
