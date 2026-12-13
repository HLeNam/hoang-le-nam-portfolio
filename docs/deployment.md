# Deployment package

Approved scope: export the current personalized portfolio into a separate, dependency-free repository suitable for GitHub and a Vercel preview. Preserve presentation, all 11 routes, 8 projects, Flight navigation, local assets and CV. No framework migration. GitHub publication was approved separately after the package was verified; Vercel deployment is still pending.

1. Export only published assets, HTML and Flight responses; retain a deterministic checksum manifest.
2. Add a Node.js adapter for HTML, Flight, local image requests and local preview; configure Vercel.
3. Verify routing, responses, file integrity and package exclusions, then document import and update steps.

Acceptance: all 11 HTML and Flight routes return the exported bytes; local assets/CV remain available; invalid paths and unknown routes do not expose files; package does not require captures or third-party dependencies to build. Browser verification of a real Vercel preview remains a separate step after publishing approval.

Progress:
- Package copied from staging to ~/projects/hoang-le-nam-portfolio with approved local filesystem access.
- Used focused inline implementation and tests without subagents or dependency installation. The user subsequently approved creating a public GitHub repository and pushing this verified package.
- Export complete: 89 files, 5,633,545 bytes; all exported bytes compared with the original published files. Capture manifest and evidence are excluded.
- Adapter complete: all 11 HTML routes and 11 Flight routes, original local image serving, GET/HEAD, allowlisted assets, 400/404/405 responses. Static HTML is kept outside public/ so Vercel rewrites can reach the adapter.
- Validation complete: 31 Node tests and 1 Python test pass; build validation passes; server syntax and JSON configuration parse checks pass. Tests invoke the actual adapter/file operations in process because child-process transport is restricted in this session.
- Self-review complete: checked filesystem precedence, function file inclusion, local asset references, HTML/Flight cache separation, and source snapshot integrity. Use process.cwd() for function file reads as recommended by Vercel. No independent agent review was requested or run.
- Local verification with approved access: npm run build and npm test passed (31 Node tests and 1 Python test); a live HTTP smoke check passed 91 requests across every HTML/Flight route and public asset, HEAD and 404. An actual Vercel deployment and browser visual/hydration checks are still pending.
- GitHub authentication succeeded for HLeNam when checked with approved network access; reauthentication was unnecessary. The user selected public visibility for HLeNam/hoang-le-nam-portfolio.
- Publication review: staged 104 release/support files; captures, backup folders, environment files and Python caches are excluded. Git whitespace checking reports trailing spaces inside an unchanged compiled shader bundle; it is preserved to keep the exported asset checksum intact.
