# SpecCheck — PHP + MySQL backend

```
index.html  style.css  script.js     ← frontend (works with or without the backend)
api/        PHP endpoints (PDO / MySQL)
sql/        schema.sql, seed.sql
scripts/    gen_seed.js — regenerates sql/seed.sql from the tables in script.js
```

## Requirements
PHP 8.1+ with `pdo_mysql`, MySQL 8 / MariaDB 10.5+, Apache (the `.htaccess` files protect config/helpers;
on nginx add equivalent `deny` rules for `api/config*.php`, `api/bootstrap.php`, `sql/` and `scripts/`).

## Setup
```bash
mysql -u root -p < sql/schema.sql                 # creates the `speccheck` database + tables
mysql -u root -p speccheck < sql/seed.sql         # hardware, games, apps, presets, current prices
mysql -u root -p -e "CREATE USER 'speccheck'@'localhost' IDENTIFIED BY 'change-me';
                     GRANT SELECT,INSERT,UPDATE,DELETE ON speccheck.* TO 'speccheck'@'localhost';"
cp api/config.local.example.php api/config.local.php    # then edit credentials + admin_key
```
Serve the folder with Apache + PHP (or `php -S localhost:8000` from this folder for a quick local test).

## Endpoints (all JSON, all under `/api/`)
| Endpoint | Method | Purpose |
|---|---|---|
| `catalog.php` | GET | All hardware, games, apps, presets, latest prices (cached 1 h) |
| `builds.php` | GET / POST / DELETE `?id=` | Visitor's saved builds (max 20) |
| `history.php` | GET / POST / DELETE | Last 10 FPS checks |
| `share.php` | POST / GET `?code=` | Short share links (`?b=abcd2345`) |
| `prices.php` | GET `?name=` | Latest price + 30-day trend |
| `prices.php` | POST (header `X-Admin-Key`) | Record today's price: `{"name":"NVIDIA RTX 4070","price":579}` |

Visitors are anonymous: the browser generates a random token (sent as `X-Client-Token`); only its SHA-256 hash is stored.

## Price trends
Trends are computed from recorded history, never invented. The seed contains one price per part, so
"No trend data yet" shows until you record prices over time (30+ days apart). Example daily cron:
```bash
curl -s -X POST https://yoursite/api/prices.php -H "X-Admin-Key: $KEY" \
     -H 'Content-Type: application/json' -d '{"name":"NVIDIA RTX 4070","price":579}'
```

## Offline fallback
If `/api` isn't reachable (static hosting, server down) the frontend automatically uses its built-in data and
`localStorage`, so nothing breaks.

## Updating hardware data
Add rows to `hardware` (and `prices`) directly in MySQL; the site picks them up on next load. If you change the
tables inside `script.js` instead, run `node scripts/gen_seed.js` to regenerate `sql/seed.sql`.


## Budget optimizer (v3.1)
The optimizer no longer uses a fixed list of builds. It builds a **whole PC** (CPU, GPU, motherboard, RAM,
SSD, PSU, case, cooler) from priced parts and picks the best that fits under your budget, so a $700 budget never
returns a $1,000 build.

* Prices live at the top of the optimizer section in `script.js` (`optGpuPrices`, `optCpuPrices`, `OPT_TIERS`).
* **GPU prices for the RTX 50 / RX 9000 cards come from PC Gamer's October 2026 price tracking.** Older cards
  (RTX 30, RX 6000, early RTX 40), all CPU prices and the platform costs are **estimates** — please review them
  and edit as the market moves. Memory-shortage pricing means these numbers change often.
* A CPU/GPU pairing rule skips combinations that would bottleneck or waste money.
* The budget field shows a short note about the 2026 memory shortage.

## SEO
`index.html` contains canonical, Open Graph, Twitter and JSON-LD tags using the placeholder `YOURDOMAIN.com`.
Replace it everywhere before launch, e.g. `sed -i 's/YOURDOMAIN.com/example.com/g' index.html`, and add an
`og-image.png` (1200x630). robots.txt, a sitemap and per-game pages are not built yet.

## Data refresh behaviour
When the API is available the page **merges** database rows over its built-in data instead of replacing it, so
new built-in parts and games are never wiped by an older database seed. Regenerate `sql/seed.sql` with
`node scripts/gen_seed.js` to push the new hardware, games and apps into MySQL.
