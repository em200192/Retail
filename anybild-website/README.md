# ANYBILD GROUP — company website

Static one-page website built from the 2026 company profile (black + gold identity).

- Arabic first (RTL) with an English switch (top bar). Arabic text lives in `index.html`,
  English in `assets/js/i18n.js`. `?lang=en` opens the English version directly.
- No build step: open `index.html`, or serve the folder with any static host
  (e.g. `python3 -m http.server` then visit http://localhost:8000).
- Images and logos in `assets/img/` were extracted from the profile PDF.
- The contact form opens the visitor's email app addressed to info@anybild.com.

Sections: hero slider, about + stats, journey timeline, leadership, vision/mission/values,
group services, companies (Continent, Trinity, Royalton, ANYBILD Entertainment, Maysan Spa,
Mega Style & Health), partners & clients, achievements, contact.
