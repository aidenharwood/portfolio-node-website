# portfolio-node-website

The frontend of [aidenharwood.uk](https://aidenharwood.uk): Vue 3, TypeScript, Vite and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

The site runs on http://localhost:3000 and expects [portfolio-node-api](https://github.com/aidenharwood/portfolio-node-api) on port 4000. Without it the room still works, but projects, posts and the terminal don't load.

`npm run build` type-checks and builds. A push to `main` deploys.

## Where things are

| Path | What it is |
| --- | --- |
| `src/room/iso.ts` | The isometric voxel renderer |
| `src/room/models.ts` | Everything in the room, block by block |
| `src/room/objects.ts` | What each object says and links to, and which object stands for which project |
| `src/components/cluster/route-map.ts` | The stops and lines on the How it works map |
| `src/composables/useTerminalSession.ts` | The browser's side of the terminal |
| `src/components/markdown/` | Components that posts and projects can use, by file name |

A new page needs a line in `public/serve.json` as well as in the router. That file tells the production server which addresses are real, and everything else gets a 404.

Projects and posts live in their own repositories. A new project shows up by itself, with a crate as its picture until it gets an object of its own in `objects.ts`.
