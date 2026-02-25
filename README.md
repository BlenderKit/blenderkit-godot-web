# blenderkit-godot-web

Static marketing/documentation website for the [BlenderKit Godot plugin](https://github.com/BlenderKit/blenderkit-godot).

Built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com), deployed to GitHub Pages.

## Development

```sh
bun install
bun run dev      # dev server with hot reload
bun run build    # build to dist/
bun run preview  # preview built output
```

## Deploy

Pushes to `main` automatically deploy via GitHub Actions (`.github/workflows/deploy.yml`).
