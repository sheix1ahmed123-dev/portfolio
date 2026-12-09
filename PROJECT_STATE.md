# Ahmed Atiq - Portfolio Project State

## Progress
- Last update: 9 December 2026. No fixed deadline.
- Phases 0-7 complete after the deployment checkpoint push is verified.
- Next: Phase 8, final README, update guide and acceptance checklist.

## Project
- Local folder: C:\Users\hp\OneDrive\Desktop\portfolio
- GitHub: https://github.com/sheix1ahmed123-dev/portfolio
- Live portfolio: https://portfolio-3sft.netlify.app/
- Stack: React, JavaScript, Vite, Tailwind CSS, Netlify Hosting and Netlify Forms.
- Local environment: Windows 11, Node.js 22.21.0, npm 10.9.4.

## Design and content decisions
- 2026-12-09: Follow the approved cream portfolio PDF. Use locally bundled
  Lora headings and Source Sans 3 body text, rust accents and an arch portrait.
- Developer approved the responsive hero heading with a 46px maximum.
- Keep profile, education, skills, projects and contact content in src/data/portfolio.js.
- ResumeMatch AI is the first project. Its card uses the approved earlier dashboard screenshot.
- Public contact options: contact form and GitHub. Optional public CV skipped.

## Local verification
- Production build passed.
- Layout checked at 360x800, 768x1024 and 1366x768 in Chrome.
- Mobile menu keyboard interaction, focus return and contact form Tab order passed.
- No red console errors reported on the tested local production preview.
- Local mobile Lighthouse: Performance 95, Accessibility 100,
  Best Practices 100, SEO 92.

## Phase 7 deployment and live verification
- GitHub main was connected to Netlify production.
- netlify.toml sets npm run build, dist and Node.js 22.21.0.
- Netlify detected the contact form.
- Developer confirmed a live test submission reached the dashboard and email inbox.
- Developer confirmed the portfolio, mobile menu, project demo link and contact
  layout worked on a real phone.
- Commit eb0d8ac added absolute sharing URLs.
- Live HTML contained the expected canonical URL, og:url and og:image.
- Developer opened the public share image and confirmed the portrait displayed.

## Remaining checks and scope
- Lighthouse scores above are from the local production build.
- Rendering of a share card inside a third-party social app has not been tested.
- Final README, update instructions and release checklist are pending.

## Next three actions
1. Verify the Phase 7 checkpoint commit on GitHub.
2. Replace the starter README with portfolio setup and update instructions.
3. Review the final acceptance checklist and record any remaining untested items.
