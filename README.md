# blenderkit-godot-web

**Live site:** https://blenderkit.github.io/blenderkit-godot-web/

Getting-started website for users of the [BlenderKit Godot
plugin](https://github.com/BlenderKit/blenderkit-godot).

Covers requirements, installation, enabling the plugin, and the full
browse → Send to Godot → project workflow.

Built with [Astro](https://astro.build) and plain CSS, deployed to GitHub Pages.

Aside from the website itself, logos and screenshots in this repo might (or
might not) be used on Godot AssetLib and other places requiring such files to be
publicly hosted.

## Development

```sh
bun install
bun run dev      # dev server with hot reload
bun run build    # build to dist/
bun run preview  # preview built output
```

## Deploy

Pushes to `main` automatically deploy via GitHub Actions (`.github/workflows/deploy.yml`).
