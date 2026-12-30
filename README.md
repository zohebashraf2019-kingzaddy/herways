# HM Studio (Fadez N' Braidz)

Website for Hayley Myers' barber and braiding suite in Sparks, NV. Plain HTML, CSS and JavaScript with no build step, plus one small Vercel function for the contact form.

**Deploy:** import this repo in Vercel, framework preset "Other", no build command. `/services`, `/gallery`, `/about`, `/policies` and `/contact` work as clean URLs.

| To change | Edit |
| --- | --- |
| Services, prices, times, deposits, photos | `js/services-data.js` |
| Logo and bio picture | `assets/img/website-logo.webp` (and `favicon.png`) |
| Studio hours | the hours list in `index.html`, `about.html` and `contact.html`, plus `H` in `js/site.js` |
| Gallery pictures | `gallery.html` (home page shows 4, in `index.html`) |
| Policies | `policies.html` |
| Colors and fonts | top of `css/style.css` |

**Contact form:** `api/contact.js` emails questions through Gmail. In Vercel, add `GMAIL_USER`, `GMAIL_APP_PASSWORD` (a Google app password) and `CONTACT_TO` (Hayley's email), then redeploy. Until then the form offers visitors a ready-made text to (775) 376-3050.

All booking buttons open Hayley's GlossGenius page. No appointments or payments are handled on this site.
After the final domain is set, change `og:image` in each page to the full URL.

Website Designed & Developed by [Nexora Digital](https://www.nexoradigital.live)
