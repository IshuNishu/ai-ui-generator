
# AI UI Generator (Minimal Assignment Version)

## Stack
- Next.js (Frontend + Backend in one app)
- In-memory state (no database)
- Simple multi-step AI agent

## Agent Steps
1. Planner → creates UI plan (JSON)
2. Generator → converts plan to UI tree
3. Explainer → explains decisions

## Components
- Button
- Card
- Input
- Modal
- Navbar

## Run locally
```bash
npm install
npm run dev
```

## Limitations
- No database (in-memory versions)
- Simple renderer
- Basic validation only

## Future Improvements
- Real diff view
- Persistent storage
- Better planner prompts
