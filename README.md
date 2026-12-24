# Webster Robotics & AI

A responsive, multi-page website for a company setting up school robotics labs for Classes 3–8. Built with semantic HTML, CSS, vanilla JavaScript, and Vite.

## Run locally

Use Node.js 22 or later and npm.

```powershell
npm install
npm run dev
```

Open the localhost URL printed by Vite.

```powershell
npm run build
npm test
npm run preview
```

The production website is generated in `dist`. Deploy that directory to any static web host.

## GitHub Pages

Live website: <https://websterai.in/>

Pushes to `main` automatically build and publish the site using the [Pages workflow](.github/workflows/deploy-pages.yml). The workflow can also be started manually from the repository's Actions tab.

GitHub Pages must use **GitHub Actions** as its deployment source in the repository's **Settings > Pages**.

The [Vite configuration](vite.config.js) uses the root base path `/` for the custom domain. GitHub Pages must have `websterai.in` configured as its custom domain; the original GitHub Pages project URL redirects there.

The domain uses Hostinger DNS with these website records:

- Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`.
- A `CNAME` record for `www` pointing to `angaddubey10.github.io`.

Preserve unrelated MX and TXT records when changing website DNS. Enable **Enforce HTTPS** in GitHub Pages once the domain's certificate is ready. Custom-workflow deployments do not require a repository `CNAME` file.

## Pages and shared layout

- `/` — a concise homepage: introduction, three offering summaries, learning preview, and contact call-to-action.
- `/labs/` — lab formats, equipment and activity planning, workshops, showcases, and the setup process.
- `/learning/` — class-wise learning stages and interactive sample projects.
- `/teacher-support/` — practical teacher preparation and support discussions.
- `/gallery/` — labelled AI concept images and the accessible image viewer.
- `/about/` — the founding team and the two future-partnership/showcase placeholders.
- `/contact/` — telephone contacts, the school-brief form, and FAQs.

Each route has a real HTML entry in the [Vite configuration](vite.config.js), so direct links and refreshes work on GitHub Pages without SPA fallback rules. Every subpage has breadcrumbs and explicit home/related-page links; browser back and forward use normal document navigation.

Common metadata assets, navigation, SVG symbols, and the footer live in `src/partials`. Vite inserts them into each HTML document **before** processing assets, both in development and production. Navigation and content do not depend on JavaScript rendering. The shared header marks the current page with `aria-current="page"`.

The shared script handles navigation only. Project tabs, gallery controls, and brief generation are loaded only on their relevant pages. Enquiry calls to action link directly to the focusable brief panel at `/contact/#school-brief`, rather than the top of the Contact page. Lab-specific links use `/contact/?interest=...#school-brief`, preserving topic preselection; an unrecognised topic produces a visible notice. FAQ links continue to target `/contact/#faq`.

The homepage has its own `src/home.js` and `src/home.css`: a layered lab-inspired hero, original card illustrations, gentle floating/circuit motion, and one-time scroll reveals. The visible motion toggle pauses decorative animation and reveals all content. System reduced-motion preferences are respected, keyboard focus reveals its containing card immediately, and content remains visible without JavaScript. Pointer parallax only runs for a fine mouse pointer, and decorative hero animations pause when the hero is offscreen or the page is hidden. No animation library is required.

## Included

- A short school-focused homepage with dedicated pages for detailed information.
- A distinct emerald, charcoal, white, and pale-green theme. Normal text must retain at least 4.5:1 contrast; body copy and form inputs remain comfortably readable.
- Browsable lab information and a concept gallery with previous/next buttons, arrow keys, Escape dismissal, and focus restoration.
- Class-group project tabs, expandable FAQs, reduced-motion support, and visible keyboard focus.
- The existing founding-team information and both telephone contacts.
- Two explicitly labelled future-partnership/showcase placeholders. These are not endorsements or completed work.
- A downloadable school brief with focused tests using Node's built-in test runner.

## Design and image provenance

The redesign uses the reference site's broad information structure (lab offerings, curriculum and teacher support, project exploration, gallery, partnerships, FAQs, and school enquiries), but not its copy, photographs, logos, statistics, or testimonials.

The classroom and proposed-lab images in `public/images` were generated specifically for Webster. Each has a smaller responsive variant. Visible captions identify them as **AI-generated concepts**, not actual Webster installations, classes, or partner schools. Keep those disclosures wherever the images are used.

The book, workshop, showcase, and project graphics are original HTML/CSS/SVG illustrations. Webster does not claim a learning app, external accreditation, school clients, installed labs, or measured impact figures.

## Lab planner and contact details

The contact-page form downloads a plain-text brief to the visitor's device. It does **not** store personal data, submit an enquiry, book a demonstration, or send an email. The interface states this explicitly and directs visitors to the existing telephone contacts for an actual enquiry. Optional name and email fields only appear in the local download. To accept live enquiries, connect a real submission service and update the disclosures before publishing.

Company branding and service descriptions are starter copy; confirm the actual offerings before launch. No school endorsements, client counts, or outcome statistics are implied.

Fonts are served by Google Fonts, with local sans-serif fallbacks. All illustrations and concept photos are local assets.
