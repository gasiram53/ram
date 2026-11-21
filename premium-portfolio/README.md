# Gasiram Pangi — Premium Portfolio

## Run locally

From the repository folder, start any static server:

```bash
python -m http.server 4173
```

Open `http://localhost:4173/premium-portfolio/`.

You can also open `premium-portfolio/index.html` directly, though a local server is recommended for downloads and browser compatibility.

## VS Code setup

1. Open this project folder in VS Code.
2. Install the **Live Server** extension.
3. Open `premium-portfolio/index.html`.
4. Right-click in the editor and select **Open with Live Server**.

## Replace editable placeholders

- Profile: `assets/images/profile.jpg`
- Hospital preview: `assets/images/project-hospital.jpg`
- Pixora preview: `assets/images/project-pixora.jpg`
- Sales preview: `assets/images/project-sales.jpg`
- Resume: `assets/resume/resume.pdf`
- Institution names, academic years, CGPA and certificate details can be edited in `index.html`.
- GitHub and LinkedIn links are already configured.

## Contact form

The included form validates all fields and opens the visitor's configured email application with the entered details. It does not claim server delivery or display a false success message. To receive submissions directly, connect it to Formspree, Netlify Forms, EmailJS, or a Flask endpoint.

## Deployment

### GitHub Pages

1. Commit and push the project to GitHub.
2. Open **Settings → Pages**.
3. Select the `main` branch and `/ (root)` folder.
4. Save and wait for GitHub Pages to publish the site.

The root `index.html` redirects to `premium-portfolio/index.html`.

### Netlify

1. Create a Netlify account.
2. Drag the repository folder into Netlify Deploys or connect the GitHub repository.
3. Use no build command and set the publish directory to `premium-portfolio`.

## Optional Flask integration

The static form is intentional and requires no backend. If server-side delivery is needed, create a Flask `/contact` endpoint, validate server-side fields, enforce spam protection such as a CSRF token or reCAPTCHA, and submit via `fetch()` from `assets/js/script.js`.
