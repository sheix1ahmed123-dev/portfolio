# Ahmed Atiq — Developer Portfolio

[View the live portfolio](https://portfolio-3sft.netlify.app/)

I am a BS Software Engineering student at International Islamic University Islamabad.
This portfolio brings together my projects, technical skills, education and contact form.

## Featured project

**ResumeMatch AI** compares a PDF resume with a job description. Its dashboard
explains the match score, shows matched and missing skills, and suggests improvements.

[Try ResumeMatch AI](https://resumematch-ai-production-2bf211d4.up.railway.app/) · [View its source code](https://github.com/sheix1ahmed123-dev/resumematch-ai)

## Run locally on Windows

The project was built with Node.js 22.21.0 and npm 10.9.4. From PowerShell,
clone the repository into a new working directory and install the locked dependencies.

```powershell
git clone https://github.com/sheix1ahmed123-dev/portfolio.git
Set-Location .\portfolio
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. To preview a production build, stop the
development server with Ctrl+C and run:

```powershell
npm.cmd run build
npm.cmd run preview
```

## Edit content or add a project

Portfolio content lives in `src/data/portfolio.js`. The components read this file
to display the profile, education, skills, project cards and contact link.

1. Save the new project's screenshot in `public/projects/`.
2. Open `src/data/portfolio.js` and find `export const projects`.
3. Copy the existing ResumeMatch AI entry into the same array. Give the new entry
   a unique `id` and update `name`, `description`, `technologies`, `screenshot`,
   `screenshotAlt`, `githubUrl` and `liveUrl`.
4. Use a site-relative screenshot path such as `/projects/resumematch-dashboard.png`.
   The filename in that path must match the file in `public/projects/`.
5. Open the local Projects section. Check the image, text and both links.

## Publish an update

For a project-card update, run these commands from the repository root after
checking the local preview. Review the staged file list before committing.

```powershell
npm.cmd run build
git add -- src/data/portfolio.js public/projects/
git diff --cached --stat
git commit -m "Update portfolio projects"
git push origin main
```

Netlify builds from `main` using `npm run build` and publishes `dist`.
The settings are recorded in `netlify.toml`. Once the new commit is marked
Live in Netlify, open the public portfolio and verify the change.

## Contact form

The site uses Netlify Forms with required fields, email validation and a honeypot.
Local preview validates input without sending a message. On the live site,
verified submissions appear in the Netlify dashboard and trigger the configured
private email notification. The public contact options are the form and GitHub.

## Verification

| Check | Recorded result |
| --- | --- |
| Responsive layout in Chrome | Checked at 360 × 800, 768 × 1024 and 1366 × 768 |
| Keyboard navigation | Mobile menu, Escape, focus return and contact field order checked |
| Local mobile Lighthouse | Performance 95, Accessibility 100, Best Practices 100, SEO 92 |
| Live phone check | Portrait, navigation, project demo link and contact layout checked |
| Live form delivery | Test submission confirmed in Netlify and the recipient inbox |
| Sharing metadata | Public canonical URL, Open Graph image URL and portrait verified |

Lighthouse scores were measured on the local production preview. Rendering of
the share card inside a third-party social app has not been tested.

## Stack

React, Vite, Tailwind CSS, locally bundled Lora and Source Sans 3 fonts,
GitHub, Netlify Hosting and Netlify Forms.
