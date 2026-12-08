# Deima Travels · Partner site (B2B)

Static website for overseas travel agencies and tour operators. English, Korean and Japanese.
No build step: upload the folder as it is to GitHub Pages, Cloudflare Pages or any web host.

- `index.html`, `style.css`: page shell and design
- `app.js`: pages (home, tour pages, partner registration) and all interface text in EN/KO/JA
- `data.js`: the six tours (days, hotels, prices, inclusions) in EN/KO/JA; edit prices and hotels here
- `img/`: photos (from the Deima itinerary PDFs) and logos
- `pdf/`: the six itinerary PDFs offered for download

Links: `#home`, `#ko`, `#ja`, `#tour-culture`, `#ko-tour-tea`, `#ja-partner` and so on.
The registration form prepares an email to inboundtravel@deimagroup.com; it can later be connected to the Power Automate flow used by the customer site.
