# The Cape Butler

A personal Cape Town and Winelands guide, created from over twenty years of visits. The site shares places to **eat, stay, explore and discover**, primarily for friends and people who ask us for local suggestions.

## Pages

- `index.html`: personal homepage, selected favourites and a seven-day sample itinerary
- `eat-drink.html`: restaurants, wineries and food experiences
- `stay.html`: accommodation recommendations from the original accommodation notes
- `do-discover.html`: golf, surf, hiking, wine and other activities
- `areas.html`: area-by-area introduction

All pages share `styles.css` and `script.js`. Static site, hosted on GitHub Pages with `thecapebutler.com`.

## Editorial principles

- Clearly distinguish **personal favourites**, **places we've stayed**, **tips from friends/locals**, and **places we would like to try**.
- This is a personal recommendations site, not a booking platform.
- Check every listing's current opening hours, availability and child policies before travel.
- Don't publish Greyton as a recommendation: it is intentionally excluded.
- The general contact address used for now is `bas.kemme@gmail.com`. It is only displayed in the footer's “Say hello” section; there is no separate commercial enquiry call to action.

## Add a personal photo

The story section on the homepage uses a temporary Winelands landscape image. Once a personal photograph has been chosen:

1. Upload the image to `assets/our-cape-photo.jpg` in this repository.
2. In `styles.css`, locate `.story-photo` and replace its current `background-image` URL with `url('assets/our-cape-photo.jpg')`.
3. Adjust `background-position` to frame the picture well.
4. Update the image's accessible description and caption in `index.html`.

## Source notes

- The accommodation collection is based on the user's “Afrika accomodatie” notes dated 30 May 2024.
- The food section draws on the existing Cape itinerary and later recommendations.
- La Petite Ferme in Franschhoek is included as the place where the site's owners got married.


## Original itinerary additions (November 2026)

The source is `Fleur's Winelands Itinerary for Gloobles.xlsx`, a 12-day route shared with us.

The pages now contain a dedicated **From the original 12-day itinerary** section:
- `eat-drink.html`: 30 additional restaurants, wine estates and coffee stops, grouped by region.
- `stay.html`: Leeu Estates, Vergenoegd Löw, The Shark Bay and the Perfect Hideaways beach-villa option.
- `do-discover.html`: 23 specific activity/location ideas, plus airport pickup and menu-planning notes.

Entries are labelled as **from the itinerary** and do not imply that we have personally visited, re-visited or verified every place. The existing additions (including Muizenberg, Table Mountain, Lion's Head and the approved activity categories) remain.

Some names in the source were reconciled with current venue names:
- “Table at the Meye” → The Table at De Meye.
- “Pearly” → Pearly's.
- “Quion” → Quoin Rock / its QUARTZ restaurant.
- “Son's Surf” → Son Surf School (Strand).
- “Leeuw Estate” → Leeu Estates.

Check current opening arrangements especially for Clara's Barn, as this venue has been operating selected experiences, and any seasonal venues or activities. This was an editorial addition from an existing itinerary, not an independently researched shortlist.
