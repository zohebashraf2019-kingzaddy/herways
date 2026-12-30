# HM Studio (Fadez N' Braidz)

Website for Hayley Myers' barber and braiding suite in Sparks, NV. Plain HTML, CSS and JavaScript with no build step.

**Deploy:** import this repo in Vercel, framework preset "Other", no build command. `/services`, `/about` and `/policies` work as clean URLs.

| To change | Edit |
| --- | --- |
| Services, prices, times, deposits, photos | `js/services-data.js` |
| Logo and bio picture | `assets/img/website-logo.webp` (and `favicon.png`) |
| Studio hours | the hours list in `index.html` and `about.html`, plus `H` in `js/site.js` |
| Policies | `policies.html` |
| Colors and fonts | top of `css/style.css` |

All booking buttons open Hayley's GlossGenius page. No appointments or payments are handled on this site.
After the final domain is set, change `og:image` in each page to the full URL.

Website Designed & Developed by [Nexora Digital](https://www.nexoradigital.live)
