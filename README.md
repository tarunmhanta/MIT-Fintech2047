# MIT-Fintech2047
# ApnaSaath (अपना साथ)

*Apne log, apna bharosa.*

A mobile-first hyperlocal community lending prototype for **Fintech2047 — FinSmart Product (Theme 2: Social & Crowd Lending)**, built with plain HTML, CSS, and JavaScript using fictional Solapur sample data.

## Key Features

* **Onboarding, Language & 2FA:** Name and mobile sign-in with **English**, **हिन्दी**, and **मराठी** support, **Privacy Policy** and **Terms of Use** popups, and a 4-digit OTP step.
* **GPS Map & Distance Circles:** Uses browser GPS (with Solapur fallback) on a Leaflet map with **0–10 km (Local)**, **11–30 km (Nearby)**, and **>30 km (Outside)** circles.
* **Stock-Style Borrower Profiles & Compare:** Shows a 0–100 context score, inflow/growth charts, assets, repayment history, risk notes, and side-by-side comparison.
* **Chat, Digital Agreement & Repayments:** Quick-prompt borrower chat, interactive loan slider, risk disclosures, typed full-name agreement signing, and instalment due/overdue tracking.
* **Separate Shop Perks:** Borrower-linked local merchant offers kept strictly separate from loan principal and interest repayment.

## Project Files

* `index.html` — App shell and modals
* `styles.css` — Mobile-first styles and layout
* `app.js` — Sample data, state, charts, map, localization, and flows

## Run Locally

Open `index.html` in a browser (or serve the folder over `http://localhost` for best GPS/map behavior). All data is synthetic and stored locally in the browser.
