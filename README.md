# Still Open — Frontend

React + Vite frontend for the Still Open restaurant status checker.

## Requirements

- [Bun](https://bun.sh) (recommended) or Node.js 18+

## Setup

**1. Clone the repo**

```bash
git clone https://github.com/jay-arora31/still-open-frontend.git
cd still-open-frontend
```

**2. Install dependencies**

```bash
bun install
```

**3. Configure environment**

```bash
cp .env.example .env
```

Set the backend URL in `.env`:

| Variable | Description |
|---|---|
| `VITE_API_URL` | URL of the running backend (default: `http://localhost:8000`) |

**4. Run the dev server**

```bash
bun dev
```

App is available at `http://localhost:5173`.

## Build for production

```bash
bun run build
```

Output is in the `dist/` folder.
