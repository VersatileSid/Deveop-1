# Project Rules & Architecture

## Tech Stack & Standards
- Keep code modular: split components, routes, and utilities into separate files (keep files under 250 lines).
- Do not leave placeholder comments like `// rest of code here`—write complete, working implementations.
- Never hardcode API keys, tokens, or secrets; always use `.env` files and verify `.env` is in `.gitignore`.

## Token & Context Conservation (Strict)
- Never read or search inside `node_modules/`, `dist/`, `build/`, `.next/`, `.git/`, or lockfiles (`package-lock.json`, `pnpm-lock.yaml`).
- Read only the specific files relevant to the current task rather than scanning the entire repository.
- Before installing new npm packages, check `package.json` to reuse existing libraries.

## Workflow & Verification
- When asked to plan, output a concise step-by-step checklist and wait for approval before editing files.
- After making code changes, run the build or lint check (`npm run build` or `npm run lint`) to verify there are zero syntax or type errors before finishing.