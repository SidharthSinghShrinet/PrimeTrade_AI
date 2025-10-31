## Purpose

These instructions help an AI coding agent get immediately productive in this repository. They capture the current, discoverable layout and give precise, actionable steps for common tasks. Update this file if the repository adds manifests (package.json, requirements.txt, Dockerfiles) or REAMDEs that change workflows.

## Repository snapshot (discovered)

- Top-level folders: `backend/` and `frontend/` (both empty in the current checkout).

If you don't find the files referenced below, ask the user to point you to the project manifest(s) or a README with build/run steps.

## High-level architecture (how to reason about this repo)

- Expect a two-tier web app: `frontend/` (client app) and `backend/` (API + business logic).
- Typical integration: frontend calls backend over HTTP (REST/GraphQL). Look for `fetch`, `axios`, or `graphql` usage in `frontend/src/` to find API endpoints and base URLs.
- Backend server commonly lives in `backend/` as Node (look for `package.json`, `src/index.js`, `server.js`), Python (look for `requirements.txt`, `app.py`, `main.py`, `wsgi.py`), or a container (`Dockerfile`, `docker-compose.yml`).

## What to look for first (concrete file checks)

- Root-level files: `package.json`, `pyproject.toml`, `requirements.txt`, `docker-compose.yml`, `.env`, `README.md`.
- Backend: `backend/package.json` or `backend/requirements.txt`; `backend/src/`, `backend/app.py`, `backend/server.js`, `backend/routes/`, `backend/controllers/`.
- Frontend: `frontend/package.json`, `frontend/src/`, `frontend/public/`, common frameworks: React (`src/index.js` / `src/main.jsx`), Vue (`src/main.js`), or Angular (`angular.json`).

If you find `package.json` files, prefer the `scripts` section to determine commands (install, start, dev, test, build).

## Development workflows (how to run, build, test — repo-specific examples)

- If `backend/package.json` exists:
  - Install: `npm install` in `backend/`
  - Dev: `npm run dev` (or `npm start`) — use the `scripts` entry that matches
  - Test: `npm test`

- If `frontend/package.json` exists:
  - Install: `npm install` in `frontend/`
  - Dev: `npm.run dev` or `npm start` (check `scripts`)
  - Build: `npm run build`

- If you find Python `requirements.txt` or `pyproject.toml` under `backend/`:
  - Create venv: `python -m venv .venv` then `.\\.venv\\Scripts\\Activate.ps1`
  - Install: `pip install -r requirements.txt`
  - Run: `python app.py` or follow instructions in `backend/README.md`.

Replace the above commands with the exact `scripts`/`entrypoints` when those files exist. Always prefer project scripts over assumptions.

## Project-specific conventions (discovered / instructive heuristics)

- The repo currently has only `backend/` and `frontend/` directories. If asked to change project wiring, update both sides consistently (e.g., changing an API path requires updating frontend requests and backend route handlers).
- Environment variables: search for `.env` files or `process.env` / `os.environ` usage. Prefer adding new secrets to the user's chosen env file rather than hard-coding values.
- Tests: look for `tests/`, `__tests__/`, or `spec/` folders in each top-level subproject.

## Integration points and common places to modify code

- API surface: backend route files (look under `backend/routes/` or `backend/controllers/`). Example pattern: `router.get('/api/quote', quoteController.getQuote)`.
- Client calls: `frontend/src/services/` or `frontend/src/api.js` often centralize base URLs.
- Shared models or types (if present): `shared/` or `common/` folders; otherwise sync types by editing both frontend type definitions and backend DTOs.

## When files are missing (current state)

- The repository currently has no manifests or README files; treat this as an incomplete checkout.
- Actions for the agent when encountering this state:
  1. Prompt the user: ask for the primary language, the commands to start backend and frontend, and any environment variables or secrets.
  2. Suggest a minimal set of files to add (examples below) and offer to scaffold them:
     - `backend/package.json` or `backend/requirements.txt`
     - `frontend/package.json`
     - top-level `README.md` with run instructions

If you scaffold changes, add a clear README section and fast sanity checks (a short smoke test script) so the user can confirm the environment.

## Examples of precise tasks you can perform now

- If asked to add run instructions: create `README.md` with the discovered commands (or placeholders) and a one-line quickstart.
- If asked to add CI: create `.github/workflows/ci.yml` that runs `npm ci` / `pip install` and project tests when manifests are present. Only add CI if manifests exist or after user confirmation.

## Reporting back to humans

- If you cannot find build scripts, explicitly list the files you inspected (e.g., `backend/`, `frontend/`, root) and ask for the missing manifests or the preferred start commands.
- When making changes that affect both layers (API path, auth scheme), include a short checklist of places to update (backend routes, frontend API calls, environment variables).

---
If you want, I can now scaffold minimal `package.json` and README stubs for `backend/` and `frontend/` so you can iterate; tell me whether you prefer Node (Express + React) or Python (FastAPI) for the backend and which frontend framework you want.
