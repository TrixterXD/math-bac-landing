# EasyMath — Agent Instructions

## Project
- Bilingual mathematics preparation landing page; Romanian is default (`/ro`), Russian is alternative (`/ru`). Contact requests are the primary conversion.
- Stack: Next.js 16 App Router, React 19, strict TypeScript, CSS Modules, Biome, Resend, Cloudflare Turnstile, libphonenumber-js.
- Develop on native WSL/Linux using Node.js 24 and npm. The current source code and approved task define the actual implementation.

## Engineering
- Prefer simple, readable code and focused responsibilities. Avoid speculative abstractions, global state and unnecessary dependencies.
- Prefer Server Components; use Client Components and local state only where needed.
- Use PascalCase for components and camelCase for functions/utilities. Follow existing file and folder conventions.
- Keep TypeScript strict; do not bypass errors with unjustified assertions, `any` or disabled checks.
- Preserve existing localization, routing, SEO metadata and accessibility.

## Design
- Preserve the EasyMath visual identity: warm cream, coral, lavender, navy and Manrope.
- Reuse tokens in `src/app/globals.css`, CSS Modules and approved visual references in `design/reference/`.
- Keep text and controls semantic and responsive; runtime images belong in `public/`. Do not invent business claims or change approved content without approval.

## Contact and security
- Validate untrusted inputs on the server, verify Turnstile before delivery, and keep phone numbers normalized to E.164.
- Preserve the distinction between accepted delivery, confirmed failure and uncertain delivery. Clear the draft only on confirmed success; protect against duplicate submissions and draft loss during locale switching.
- Keep secrets server-side and out of logs, responses and Git. Do not send live emails or make live provider test requests without approval.

## Workflow
- Work on one approved task at a time. No unrelated refactoring, new dependencies, architecture changes or deployments without approval.
- Run relevant `npm run typecheck`, `npm run lint`, `npm run build` and manual checks. Do not introduce automated test infrastructure without approval.
- Report changed files, checks actually run, limitations and any follow-up. Keep `main` stable; use Conventional Commits. Commit, push and deploy only with developer approval.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
