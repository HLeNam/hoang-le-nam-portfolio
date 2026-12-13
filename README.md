# Hoang Le Nam — Portfolio

A deployable snapshot of the current personalized portfolio: 11 routes, 8 project pages, animated backgrounds, the project scene, skills, organization imagery and downloadable CV. About 5.6 MB of published files; no capture archive, backup folders or 3D room models.

## Local preview

Use Node.js 24.x. No dependency installation is required.

```sh
npm run build
npm test
npm start
```

Open http://127.0.0.1:4173. To choose another port: `PORT=4180 npm start`.
The preview listens on your own machine, so localhost works only there.
Python 3 is needed for the exporter test and for refreshing the snapshot, but not for the website build or serving.

## GitHub and Vercel

Repository: [HLeNam/hoang-le-nam-portfolio](https://github.com/HLeNam/hoang-le-nam-portfolio). In Vercel, use **Add New → Project → Import Git Repository**. Choose this repository's root as the Root Directory. `vercel.json` supplies:

- Framework: **Other** (`null`), Node.js **24.x**.
- Build Command: `npm run build`.
- Output Directory: `public`.
- Install Command: `node --version` (there are no npm dependencies).

No environment variables or Cloudinary account are required. Test the first deployment's preview before promoting it: direct load and refresh on a project page, menu navigation, browser back/forward, project animations, mobile menu, skill icons and CV download. Platform deployment and a real browser smoke check have not been performed as part of this package preparation.

Reference: [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json), [Node.js functions](https://vercel.com/docs/functions/runtimes/node-js), [supported Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## How it works

- `public/`: scripts, styles, fonts, images, shaders and CV; served as static assets on Vercel.
- `data/pages/` and `data/flight/`: exported HTML and React Server Component responses, kept outside the public directory to prevent static files shadowing navigation requests.
- `api/portfolio.js` and `lib/respond.cjs`: a small Node.js function handles HTML, Flight and local `/_next/image` requests. Images return their original bytes, matching the current local server; width and quality parameters do not resize them.
- `data/release.json`: route list and checksums. Build validates the snapshot and its asset references; it does not compile or recover Next.js source.
- `tools/export.py`: refreshes the release from the original working project. It replaces **only `data/` and `public/`** inside this package.

The browser runtime is the retained compiled React/Next.js application with the current personal content and presentation changes. This is a release repository, not a reconstructed Next.js development project. The original working project's content and build scripts remain the editing source. Existing third-party asset notices are retained, including `public/images/skills/LICENSES.txt`; no blanket license is asserted for the captured presentation/runtime.

## Refresh after editing

Run the original project's build first. Then export it into this package, check the result, review the changes and push when ready:

```sh
python3 tools/export.py /path/to/original/faheem-clone
npm run build
npm test
```

The source project is needed only on your editing machine. GitHub and Vercel use the committed snapshot directly. Do not hand-edit only one of an HTML/Flight/compiled-client pair; use the original build so they remain consistent.

## Working directory

The deployment package is maintained in `~/projects/hoang-le-nam-portfolio`. The initial `/tmp` directory was only a staging copy. The original portfolio editing project remains separate.
