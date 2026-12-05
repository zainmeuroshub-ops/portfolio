/** AI Knowledge Hub — educational guide content. Edit here to update the section. */

export interface Principle {
  title: string;
  body: string;
  example?: string;
}

export const promptPrinciples: Principle[] = [
  { title: "Define a clear role", body: "Tell the AI who it should act as, so it uses the right expertise and vocabulary.", example: "Act as a senior frontend developer who specialises in accessibility." },
  { title: "Explain the task precisely", body: "State exactly what you want done, with one main goal per prompt.", example: "Refactor the Navbar component to support a mobile drawer." },
  { title: "Provide relevant context", body: "Share the stack, versions, related code and why the task matters. Relevant context beats more context.", example: "Next.js 15 App Router, TypeScript, Tailwind CSS v4. The drawer must reuse our Modal focus trap." },
  { title: "Specify the output format", body: "Say what you want back: code only, a diff, a table, a checklist, or a short explanation.", example: "Return only the changed files, each in its own code block." },
  { title: "Add constraints and requirements", body: "List the rules the answer must follow, such as performance, accessibility, compatibility and style.", example: "No new dependencies. Must pass the existing ESLint config." },
  { title: "Provide examples", body: "A small example of the input and desired output removes ambiguity faster than paragraphs of description.", example: "Input: 'hello world' → Output: 'Hello World'" },
  { title: "Break large tasks into steps", body: "Ask for a plan first, then implement one step at a time and check each result.", example: "First list the steps. Wait for my approval before writing code." },
  { title: "Say what to avoid", body: "Name the things that must not change or must not be done.", example: "Don't rename existing props or change the public API." },
  { title: "Ask for missing information", body: "Invite the AI to ask questions or list assumptions instead of guessing.", example: "If anything is unclear, ask before you start. List your assumptions." },
  { title: "Review, test and improve", body: "Treat the first answer as a draft: test it, then give focused feedback to refine it.", example: "The mobile menu doesn't close on Escape. Fix only that." },
];

export interface PromptPair {
  label: string;
  weak: string;
  strong: string;
  why: string[];
}

export const promptPairs: PromptPair[] = [
  {
    label: "Building a website",
    weak: "Make me a website.",
    strong:
      "Act as a senior frontend developer. Build a responsive portfolio website using Next.js, TypeScript, Tailwind CSS, and Framer Motion. Create a modern dark theme, reusable components, accessible navigation, responsive layouts, and smooth animations. Preserve the existing functionality and do not modify unrelated files.",
    why: ["Defines a role and the exact stack", "Lists concrete requirements (theme, accessibility, responsiveness)", "Sets boundaries: preserve existing functionality"],
  },
  {
    label: "Debugging",
    weak: "My code doesn't work, fix it.",
    strong:
      "This React component throws 'Cannot read properties of undefined (reading map)' on first render. Here's the component and the API response shape. Explain the cause in one or two sentences, then give the minimal fix. Don't change the props interface.",
    why: ["Includes the exact error", "Provides the relevant code and data shape", "Asks for a minimal, bounded fix"],
  },
  {
    label: "Writing an API",
    weak: "Write an API for users.",
    strong:
      "Act as a Python backend engineer. Using FastAPI, Pydantic v2 and SQLAlchemy 2, create CRUD endpoints for a User model (id, email, name, created_at). Validate email format, return 404 for missing users, and include type hints. Return the router, schemas and model as separate code blocks.",
    why: ["Names framework versions", "Specifies fields, validation and error behaviour", "Defines how the output should be organised"],
  },
];

export const tokenTechniques: Principle[] = [
  { title: "Concise but specific", body: "Cut filler words, keep the details that change the answer." },
  { title: "Skip unnecessary background", body: "Leave out history the AI doesn't need to do the task." },
  { title: "Share only relevant code", body: "Send the component or function involved, not the whole repository." },
  { title: "Don't repeat instructions", body: "Say each rule once. Repetition costs tokens and can confuse priorities." },
  { title: "Use structured prompts", body: "Headings or tags (Role, Task, Context, Constraints, Output) make intent clear with fewer words." },
  { title: "Ask for focused answers", body: "Request exactly the part you need: a fix, a list or a single function." },
  { title: "Split large tasks", body: "Smaller tasks produce smaller, more accurate responses and fewer retries." },
  { title: "Scope code changes", body: "Ask to change one component instead of reviewing the entire codebase." },
  { title: "Reuse project context", body: "Keep standing instructions in project files (such as CLAUDE.md, AGENTS.md or editor rules) or project settings instead of re-pasting them." },
  { title: "Summarise long conversations", body: "Ask for a summary, then continue in a fresh conversation with just that summary." },
  { title: "Targeted debugging", body: "Provide the error, the stack trace and the suspect code, not every file." },
  { title: "Skip explanations when not needed", body: "Ask for 'code only' when you already understand the approach." },
  { title: "Request only changed sections", body: "Ask for diffs or changed files rather than full reprints of unchanged code." },
  { title: "Use context efficiently", body: "Put the most important information first and remove stale context." },
  { title: "Know your tool's limits", body: "Models and tools have different context limits and pricing, so check the documentation for the one you use." },
];

export const tokenExample = {
  weak: "Check my whole website and fix everything and make it better and also add some animations and change the design.",
  better:
    "Review the Hero component only. Improve its responsiveness and animation performance. Preserve its existing content, props, routes, and functionality. Return only the files that require changes.",
  why: [
    "Scope: one component instead of the whole site, so far less code needs to be read and returned",
    "Clear goal: responsiveness and animation performance, instead of the open-ended 'make it better'",
    "Boundaries: preserving content, props and routes avoids unwanted changes and follow-up corrections",
    "Output: 'only the files that require changes' avoids reprinting unchanged code",
  ],
};

export const notShorterPoints = [
  "A vague short prompt often leads to a wrong answer, then several follow-ups, which costs more in total.",
  "Constraints like 'don't change the API' are short to write and prevent expensive rework.",
  "Aim for complete and relevant, not merely short: every sentence should change the result.",
];

export interface GuideTopic {
  title: string;
  body: string;
}

export const bestOutputTopics: GuideTopic[] = [
  { title: "Choose the right tool", body: "Chat assistants for explanations and drafts, research tools for cited facts, coding agents for changes inside a real codebase, app builders for prototypes." },
  { title: "Provide useful context", body: "Stack and versions, relevant code, the goal, and who will use the result." },
  { title: "Define success criteria", body: "Describe what 'done' looks like: tests pass, matches the design, handles the empty state." },
  { title: "Request production-ready code", body: "Ask for typed code, error handling, edge cases and no placeholder TODOs." },
  { title: "Ask for maintainable code", body: "Request reusable components, clear naming and consistency with existing patterns." },
  { title: "Require error handling", body: "Specify how failures should behave: messages, retries, fallbacks, status codes." },
  { title: "Require accessibility", body: "Ask for semantic HTML, keyboard support, labels, focus management and sufficient contrast." },
  { title: "Require responsive design", body: "Name the breakpoints and how the layout should adapt at each." },
  { title: "Ask for performance", body: "Mention budgets and concerns: bundle size, re-renders, lazy loading, query efficiency." },
  { title: "Request tests", body: "Specify the framework and the cases to cover, including edge cases." },
  { title: "Review AI-generated code", body: "Read it like a teammate's pull request: logic, security, naming, unnecessary complexity." },
  { title: "Improve prompts iteratively", body: "When the result misses, add the missing constraint or example rather than starting over." },
  { title: "Avoid hallucinated APIs and facts", body: "Ask the AI to use only APIs from the versions you name, and to say when it's unsure." },
  { title: "Verify before using", body: "Check packages exist, run the build and tests, and confirm facts in official documentation." },
];

export const workflowSteps = [
  { title: "Define the goal", body: "Write down the outcome and how you'll know it's achieved." },
  { title: "Select the tool", body: "Pick the tool that fits the job: chat, research, editor or agent." },
  { title: "Provide context", body: "Share the relevant files, versions and constraints." },
  { title: "Write a structured prompt", body: "Role, task, context, constraints, output format." },
  { title: "Generate", body: "Get the first result and treat it as a draft." },
  { title: "Review", body: "Read it critically for correctness and fit." },
  { title: "Test", body: "Run the build, tests and the feature itself." },
  { title: "Give focused feedback", body: "Point to the specific problem and what should change." },
  { title: "Refine", body: "Iterate until the success criteria are met." },
  { title: "Verify", body: "Confirm the final result independently before shipping." },
];

export interface CodingWorkflow {
  title: string;
  prompt: string;
}

export const codingWorkflows: CodingWorkflow[] = [
  { title: "Understand an existing codebase", prompt: "Explore this repository and explain its architecture: main folders, data flow, and where routing, state and API calls live. Don't change any files." },
  { title: "Plan a new feature", prompt: "I want to add saved searches. Propose an implementation plan: data model changes, API endpoints, UI components, and risks. Don't write code yet." },
  { title: "React / Next.js component", prompt: "Create a reusable Next.js client component `FilterTabs` with TypeScript props for items, active value and onChange. Keyboard accessible (role=tablist), Tailwind CSS, no new dependencies." },
  { title: "Node.js API", prompt: "Add an Express route GET /api/orders/:id that validates the id, returns 404 when not found and 200 with the order otherwise. Use the existing db helper and error middleware." },
  { title: "Python / FastAPI API", prompt: "Using FastAPI and Pydantic v2, add a POST /items endpoint with a request schema (name: str, price: positive float), dependency-injected DB session, and proper 201/422 responses." },
  { title: "Shopify", prompt: "In this Online Store 2.0 theme, create a Liquid section that shows product metafield `specs.ram` and `specs.storage` in a table, with schema settings for the heading. Don't modify other sections." },
  { title: "WordPress", prompt: "Write a WordPress plugin function that registers a 'Case Study' custom post type with title, editor, thumbnail and excerpt support. Follow WordPress coding standards and escape all output." },
  { title: "Debug an error", prompt: "Here's the error, stack trace and the function it points to. Explain the root cause briefly and give the minimal fix. Don't refactor unrelated code." },
  { title: "Refactor", prompt: "Refactor this component to remove duplicated logic into a custom hook. Behaviour and props must stay identical. Show the new hook and the updated component only." },
  { title: "Database schema design", prompt: "Design a PostgreSQL schema for invoices with line items and payments. Include keys, constraints and indexes for listing invoices by customer and date. Explain each index in one line." },
  { title: "Documentation", prompt: "Write a README section for this module: purpose, setup, environment variables, and a usage example. Keep it under 300 words." },
  { title: "Unit tests", prompt: "Write Vitest unit tests for `calculateTotal`, covering empty input, discounts, rounding and negative quantities. Follow the style of existing tests in the repo." },
  { title: "UI/UX improvements", prompt: "Review this form for usability and accessibility. List the top five issues with concrete fixes, most impactful first. Don't change the visual design system." },
  { title: "Code review", prompt: "Review this diff like a senior engineer. Focus on correctness, edge cases and readability. Label each finding as blocker, suggestion or nit." },
  { title: "Security review", prompt: "Review this API route for security issues: input validation, authentication, authorisation, injection and data exposure. Give severity and a fix for each finding." },
  { title: "Git commit message", prompt: "Write a conventional commit message for this diff: a short subject under 72 characters and a body explaining why the change was made." },
];

export const safeModificationRules = [
  { title: "Minimal changes", body: "Change only what the task requires." },
  { title: "Preserve architecture", body: "Follow the existing folder structure, patterns and state management." },
  { title: "Preserve routes and APIs", body: "Don't rename routes, endpoints, props or exported functions." },
  { title: "Preserve components", body: "Extend existing components instead of replacing them." },
  { title: "No unnecessary packages", body: "Don't install dependencies unless asked, and justify any that are needed." },
  { title: "No unrelated refactoring", body: "Leave unrelated code, formatting and naming untouched." },
  { title: "Build and type checks", body: "Run the build, type check and linter before finishing." },
  { title: "Regression testing", body: "Run existing tests and check that related features still work." },
  { title: "Summarise changes", body: "List every modified file and why it changed." },
];

export const safeModificationPrompt = `Act as a senior developer working in an existing production codebase.

Task: <describe the single change>

Rules:
- Inspect the relevant files first and follow existing patterns.
- Make the minimal change needed. Don't refactor unrelated code.
- Preserve existing routes, APIs, props, components and behaviour.
- Don't install new packages unless essential. Ask first.
- Run the type check, linter, build and existing tests.

Output:
- A list of modified files with a one-line reason for each.
- Anything you couldn't verify.`;
