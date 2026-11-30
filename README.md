# Zetta-RSR project website

Static project website for Zetta-RSR. The codebase is available on [Zetta-Embodiment, feat/rsr](https://github.com/air-embodied-brain/Zetta-Embodiment/tree/feat/rsr).

## Publish

Push this repository's main branch:

```bash
git push -u origin main
```

A repository administrator or maintainer must enable **Settings → Pages → Deploy from a branch → main → / (root)** once. GitHub then publishes updates automatically, using the same branch-based deployment approach as the original Zetta project website.

Expected website: https://air-embodied-brain.github.io/zetta-rsr/

## Preview locally

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/.
