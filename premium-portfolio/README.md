# Gasiram P. — Personal Portfolio

A responsive, static portfolio for showcasing software development and data analytics work. The site uses HTML, CSS, vanilla JavaScript, Bootstrap 5 styles and local image assets; it does not require a build step or backend.

## Pages

- `index.html` — Home and profile
- `about.html` — About
- `skills.html` — Technical skills
- `projects.html` — Featured projects and filters
- `education.html` — Education, certifications and achievements
- `contact.html` — Contact details and email form

## Run locally

From the repository root, start a static server:

```powershell
python -m http.server 4173
```

Open [http://localhost:4173/premium-portfolio/](http://localhost:4173/premium-portfolio/). You can also open `premium-portfolio/index.html` directly, but a local server is recommended for consistent PDF downloads and browser behavior.

In VS Code, open `premium-portfolio/index.html` and choose **Open with Live Server** if that extension is installed.

## Project structure

```text
premium-portfolio/
├── index.html
├── about.html
├── skills.html
├── projects.html
├── education.html
├── contact.html
├── assets/
│   ├── css/       # Tokens, layout, components, animation and responsive rules
│   ├── images/    # Profile, project previews and dashboard illustration
│   ├── js/        # Navigation, project filters and motion
│   └── resume/    # Downloadable resume PDF
└── README.md
```

## Update portfolio content

- Replace `assets/images/profile.jpg` with the preferred hero photo. Keep the image subject centered for the portrait crop.
- Project titles, descriptions, technologies, education details, social links and contact information are editable in `index.html`.
- Project preview images are `assets/images/pixora.png`, `assets/images/library.png` and `assets/images/project-analytics.svg`.
- Replace `assets/resume/resume.pdf` to update the downloadable CV.
- Add certifications and achievements to the credentials section only when the details are verified.
- Skill cards intentionally show no proficiency percentages.
- Repository/demo actions are only linked when a real destination is configured. Add verified project URLs in `index.html` when available.

## Contact form behavior

The static form validates the visitor's entries and opens their configured email application with a prefilled message to `gasirampangi53@gmail.com`. It does not submit data to a server or show a false delivery confirmation. To accept submissions directly, implement and secure a Flask endpoint, then connect it to the form.

## Deploy

### GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Select the `main` branch and `/ (root)` folder, then save.
4. Configure the Pages workflow to publish the `premium-portfolio` directory.

### Netlify

Deploy the repository with no build command and set the publish directory to `premium-portfolio`.
