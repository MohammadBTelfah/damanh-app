# Damanah · ضمانة

**[Website](https://damanah.vercel.app/en)** · **[Download for Android](https://github.com/MohammadBTelfah/damanh-app/releases/latest/download/damanah.apk)** · **[الموقع بالعربية](https://damanah.vercel.app)**

![Damanah: know what your house costs before the first stone](site/public/og-en.png)

Damanah helps a homeowner in Jordan price a house from a photo of its floor plan, compare offers from verified contractors, and pay stage by stage as the house is built. The app, the server messages and the site all work in Arabic and English.

<div dir="rtl">

**ضمانة** تطبيق يحسب كميات مواد البناء وكلفتها من صورة المخطط، ثم يقارن عروض مقاولين موثّقين مع التقدير، ويقسّم الدفع على مراحل البناء. مشروع تخرّج، بالعربية والإنجليزية.

</div>

| Estimate | Offers | Progress |
|---|---|---|
| <img src="site/public/screens/estimate-en-800.webp" width="240" alt="Estimate screen with the total cost and the quantity of each material"> | <img src="site/public/screens/offers-en-800.webp" width="240" alt="Offers screen with three contractor offers"> | <img src="site/public/screens/progress-en-800.webp" width="240" alt="Progress screen with four payment stages"> |

Names and figures in the screens belong to a demo house.

## How it fits together

```mermaid
flowchart LR
  app["Flutter app<br>homeowners and contractors"] --> api["Node + Express API"]
  admin["React admin panel<br>approvals, prices, disputes"] --> api
  api --> db[("MongoDB")]
  api --> files["Cloudinary<br>plans, documents, photos"]
  api --> vision["OpenAI vision<br>reads the plan"]
  site["Next.js site"] -. APK download .-> app
```

| Folder | What it is |
|---|---|
| [`client/damanah_app`](client/damanah_app) | The Flutter app |
| [`server`](server) | The API: accounts, projects, quantities, offers, contracts, chat |
| [`admin`](admin) | The admin panel: Vite, React, Tailwind |
| [`site`](site) | The marketing site: Next.js, GSAP |

## Run it

You need Node 22.12 or newer, Flutter 3.50 and a MongoDB database. Each part has an `.env.example` that lists its settings.

```bash
# API on http://localhost:5000
cd server
cp .env.example .env      # fill it in
npm install
npm run seed              # materials and test accounts
node index.js

# App, pointed at the local API
cd client/damanah_app
flutter pub get
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:5000   # Android emulator

# Admin panel on http://localhost:3000
cd admin && npm install && npm run dev

# Site on http://localhost:3200
cd site && npm install && npm run dev
```

## Tests

```bash
cd server && node --test "tests/*.test.js"
cd client/damanah_app && flutter test
cd admin && npm run build && npm run check:ar
cd site && npm run build && npm test
```

GitHub Actions runs each group when its folder changes. The `tests/*.e2e.js` files in `server` need a running local server and a test database.

## Key decisions

- **The model reads, the code calculates.** OpenAI only pulls lengths and rooms out of the plan, and the homeowner checks them. Quantities come from formulas in [`server/utils/boq.js`](server/utils/boq.js) that have unit tests, and each line shows how it was worked out.
- **An estimate, not a structural design.** Values the plan doesn't show are assumed and listed as assumptions.
- **Payments are recorded, not processed.** A contract has four stages. The contractor adds photos, the homeowner approves, then records the payment.
- **Private files stay private.** Identity documents, contracts and site photos are served through links that expire after 30 minutes.
- **Accounts are checked on every request.** Unverified or deactivated accounts are refused, and changing the password ends old sessions.
- **English text is the key for translations.** A check fails when a string in the app or the admin panel has no Arabic.

## Deployment

See [docs/deployment.md](docs/deployment.md).
