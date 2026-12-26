# All Wheels GH website

Car rentals in Accra. Live at www.allwheelsrental.com, published by Netlify from the `main` branch.

- `index.html`: the home page, with the booking form and the chat.
- `airport-pickup/`, `chauffeur-service/`, `self-drive/`, `intercity-trips/`, `fleet/`, `toyota-rav4/`, `hyundai-tucson/`, `nissan-rogue/`, `work-and-pay/`: one page for each thing people search for.
- `assets/`: photos, the film and shared styles. Browsers keep these for a year, so give a changed file a new version number (`.v2`).
- `sitemap.xml`, `robots.txt`: the page list for Google and other search engines. Add new pages to the sitemap.

## When a price changes

The prices are in `CARS` in `index.html`, in the text and structured data of the pages above, and in the page titles.
Search the whole project for the old number and change every one.
