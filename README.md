# fledge-example-ts

A simple Bookmarks REST API built with [Bun](https://bun.sh) and TypeScript, demonstrating [fledge](https://github.com/CorvidLabs/fledge) dev-lifecycle CLI.

## Quick Start

```bash
bun install
fledge run dev      # start dev server with hot reload
fledge run test     # run tests
fledge run lint     # lint with Biome
fledge run build    # bundle for production
fledge lane run ci  # full CI pipeline (lint → test → build)
```

## API Endpoints

| Method | Path               | Description          |
|--------|--------------------|----------------------|
| GET    | `/health`          | Health check         |
| GET    | `/bookmarks`       | List all bookmarks   |
| GET    | `/bookmarks?tag=x` | Filter by tag        |
| GET    | `/bookmarks/:id`   | Get single bookmark  |
| POST   | `/bookmarks`       | Create bookmark      |
| DELETE | `/bookmarks/:id`   | Delete bookmark      |

## fledge Integration

This project uses `fledge.toml` to define tasks and lanes:

- **Tasks**: `build`, `test`, `lint`, `dev`
- **Lanes**: `ci` (lint + test + build), `check` (lint and test in parallel)

Install fledge, then use `fledge run` and `fledge lane` to manage your workflow.
