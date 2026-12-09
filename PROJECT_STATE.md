# Ahmed Atiq - Portfolio Project State

## Release
- Date: 9 December 2026. No fixed deadline.
- Final phase: Phase 8, documentation and release verification.
- Live portfolio: https://portfolio-3sft.netlify.app/
- GitHub: https://github.com/sheix1ahmed123-dev/portfolio
- Local folder: C:\Users\hp\OneDrive\Desktop\portfolio
- Previous verified deployment checkpoint: 7f67bcd.

## Decisions
- Use React, Vite and Tailwind CSS with locally bundled Lora and Source Sans 3.
- Follow the approved cream portfolio design with rust accents, arch portrait
  and a responsive hero heading capped at 46px.
- Keep editable portfolio content in src/data/portfolio.js.
- Feature ResumeMatch AI with its approved dashboard screenshot and both links.
- Public contact options are the contact form and GitHub. Public CV download skipped.
- Use the Netlify subdomain and deploy from GitHub main.

## Final acceptance checklist
- PASS: Desktop layout and individual sections reviewed by the developer.
- PASS: Layout checked at 360x800, 768x1024 and 1366x768; live site checked on a phone.
- PASS: ResumeMatch AI screenshot, repository link and demo link checked.
- PASS: Keyboard menu, Escape, focus return and contact-field order checked.
- PASS: Contact validation checked locally. Live submission reached Netlify and the inbox.
- PASS: No red console errors reported during the local production navigation check.
- MEASURED: Local mobile Lighthouse scores were Performance 95, Accessibility 100,
  Best Practices 100 and SEO 92.
- PASS: Browser title, favicon, live canonical URL, Open Graph image URL and public portrait checked.
- PASS: README documents local setup, adding projects, publishing updates and contact delivery.
- PASS: Final production build succeeded in 619 ms.
- NOT TESTED: Share-card rendering inside WhatsApp or LinkedIn.
- NOT TESTED: Fresh-clone execution of the README setup instructions.
- OUT OF SCOPE: Custom domain and public CV download.

## Maintenance
1. Edit profile, education, skills or projects in src/data/portfolio.js.
2. For a new project, add its screenshot in public/projects/ and verify both links locally.
3. Run the production build, commit and push to main, then verify the new deploy on Netlify.
