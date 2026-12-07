# Nilam Realty – Demo Project

Real estate brokerage demo for Tamil Nadu, based on `docs/real_estate_brokerage_brd_documentation_pack.md`.

## Folders
| Folder | What it is |
|---|---|
| `public-site/index.html` | Customer website (English/தமிழ், property search, directions, enquiry and visit request). Standalone, works offline with sample data. |
| `admin-console/index.html` | Admin console (dashboard, property add/remove/status, leads with contact info and agent assignment, site visits, commissions). Standalone, sample data held in memory. |
| `live-demo/index.html` | Both sites in one page, linked through a shared database (approved properties and enquiries flow between them). Needs the Claude artifact runtime (published at claude.ai); opened locally the public site shows sample data and admin shows a "live data unavailable" banner. |
| `source/` | Editable parts of the live demo: `pub.js`, `admin.html` and `build.py`. |
| `data/seed.json` | Sample properties and leads used to seed the live demo. |
| `docs/` | The BRD. |

## Run
Open `public-site/index.html` or `admin-console/index.html` in a browser. No install needed.

## Rebuild the live demo
Run `python3 build.py` from `source/` (it reads `../public-site/index.html`, `pub.js`, `admin.html` and writes `../live-demo/index.html`).

## Notes
- Scope: Tamil Nadu only (12 cities listed). The BRD also mentions Karnataka.
- Not production code: no authentication, no real backend, sample data only.
- Next steps for a real build: backend API plus database, login and roles (Super Admin, Branch Manager, Agent), map integration, SMS/email notifications.
