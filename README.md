# The Top Achievers Radio

Static frontend for **https://radio.thetopachievers.org**, built with **React + Vite + TypeScript + Tailwind CSS** and pre-rendered with `vite-react-ssg` for custom-domain deployment on GitHub Pages.

## Key Configuration
- **Domain**: `radio.thetopachievers.org` (`CNAME`, `public/CNAME`, `public/robots.txt`, `public/sitemap.xml`, `src/site.config.json`)
- **Live stream endpoint**: Update `LIVE_STREAM_URL` in `src/data/radioData.ts`
- **Station data**: 22 shows, weekly schedule, 10 podcast series, 3 feature notes, genres, and playlists live in `src/data/radioData.ts`

## Commands
```bash
# Local development (port 3000)
npm run dev

# Type-check
npm run lint

# Production static build (outputs to dist/ with CNAME, .nojekyll, 404.html)
npm run build

# Preview production build
npm run preview
```

## Deployment (GitHub Pages)
Pushing to `main` runs `.github/workflows/deploy.yml`, builds `dist/`, preserves `CNAME` (`radio.thetopachievers.org`) and `.nojekyll`, and deploys to GitHub Pages. Point your DNS `CNAME` record for `radio` to `<your-github-username>.github.io`.
