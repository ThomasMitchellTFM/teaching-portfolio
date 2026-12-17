# Teaching portfolio

## Editing the site

- Keep the site in plain HTML, CSS, and JavaScript. GitHub Pages serves the repository root directly. Preserve `.nojekyll` and use relative paths so links work under the project subdirectory.
- Follow the existing design and concise professional tone unless the task calls for a change. Use `assets/css/style.css` for shared styles and `assets/js/site.js` for navigation behavior.
- When changing shared navigation, update every page that uses it. Keep `aria-current="page"` specific to the active page. Preserve keyboard access, skip links, and native disclosure controls.
- Use verified details for qualifications and experience. Keep private contact details and student information out of public files.

## Checking changes

From the repository root, run `python3 -m http.server 3000 --bind 127.0.0.1`. No installation or build is required.

- After site edits, check internal links, fragment targets, and local assets. Include all pages when shared navigation changes.
- For layout or interaction changes, check narrow and wide screens and test keyboard navigation.
- Check changed Google Drive embeds separately while signed out when possible. Report any sharing permissions you could not verify.
