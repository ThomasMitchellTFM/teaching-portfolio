# Thomas Mitchell — Teaching Portfolio

Static HTML, CSS and JavaScript. No dependencies or build step.

## Local development

From the checkout run `python3 -m http.server 3000 --bind 127.0.0.1`. Check the homepage, desktop and mobile menus, credentials and classroom links. In Cloud, choose a free port if 3000 is occupied.

## Editing and checks

- Keep all page headers in sync, with a single current destination per content page. Shared styling and navigation live in `assets/css/style.css` and `assets/js/site.js`.
- Keep normal links relative. The error page uses the project prefix so nested missing paths can recover. Test it under the project path, since Python's default server does not serve custom errors.
- Check every internal link, anchor, asset and active navigation state. Try keyboard navigation, print, reduced motion, phone widths and 701–760px tablets.
- Use signed-out checks for Drive links, embeds, research citations and both games. Check public folder contents and permissions before adding or changing documents. Deleting public files does not erase history or copies.
- When updating a game, compare its released interface, built-in lesson and linked dataset. Refresh the screenshots using sample data. Knowledge Run has a local TSV under `assets/samples/`. Fact Drop links to a file maintained in its repository.

## Publication

GitHub Pages serves the root of main with `.nojekyll`. Keep the canonical and sharing URLs, sitemap, structured data and 404 paths aligned with the deployment at https://thomasmitchelltfm.github.io/teaching-portfolio/. Exclude 404 from the sitemap. Review the deployed site signed out after publishing.

## Planning future changes

See [the portfolio roadmap](ROADMAP.md) for completed work, the next three phases, open decisions and review criteria.
