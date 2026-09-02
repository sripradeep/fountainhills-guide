# Image credits

## Property photos

All photos of Primrose Palace (`client/public/images/*.jpg` and `source-photos/`) are yours —
supplied from `PP_Artifacts/Photos`.

## Area / local-guide photos

These six are hot-linked from Wikimedia Commons (free-license images), referenced as constants
at the top of `client/src/pages/Home.tsx`. Filenames were taken from Commons search results; the
image paths were computed from Commons' standard hashing scheme rather than verified live (this
build environment has no network access to wikimedia.org) — see the note in `README.md`.

| Used for | Commons file | URL |
|---|---|---|
| The Fountain (hero) | `Fountain_Hills_AZ_USA_The_Fountain_390031.jpg` | commons.wikimedia.org/wiki/File:Fountain_Hills_AZ_USA_The_Fountain_390031.jpg |
| McDowell Mountains | `McDowell_Mountains_at_sunset.jpg` | commons.wikimedia.org/wiki/File:McDowell_Mountains_at_sunset.jpg |
| Saguaro Lake | `Saguaro_Lake-Arizona-and_marina.jpg` | commons.wikimedia.org/wiki/File:Saguaro_Lake-Arizona-and_marina.jpg |
| Old Town Scottsdale | `Scottsdale-Old_Town_Scottsdale-1.JPG` | commons.wikimedia.org/wiki/File:Scottsdale-Old_Town_Scottsdale-1.JPG |
| Taliesin West | `TaliesinWest03_gobeirne.jpg` | commons.wikimedia.org/wiki/File:TaliesinWest03_gobeirne.jpg |
| Fort McDowell / Four Peaks (generic desert) | `Sonoran_Desert_Arizona.JPG` | commons.wikimedia.org/wiki/File:Sonoran_Desert_Arizona.JPG |

Wikimedia Commons images are freely licensed (public domain or Creative Commons — license varies
by file, shown on each file's page) but most CC-BY/CC-BY-SA licenses require attributing the
photographer if you redistribute the image itself. Hot-linking as done here is standard practice
and doesn't strictly require an on-page credit, but if you'd like to add one, visit each File:
page above for the photographer's name and exact license.

If you'd rather not depend on external hot-links at all, download your own photos of these spots
(or free stock photos) and swap the `FOUNTAIN_IMG` / `MCDOWELL_IMG` / etc. constants in
`Home.tsx` to point at local files in `client/public/images/` instead.
