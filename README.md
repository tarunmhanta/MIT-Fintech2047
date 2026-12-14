# ApnaSaath (अपना साथ)

**Apne log, apna bharosa.**

![Team ApnaSaath — Fintech2047 Champions](./Winners%20with%20judges.jpg)

A competition-winning hyperlocal community lending prototype created for **Fintech2047 — FinSmart Product** (Social & Crowd Lending), built with standard HTML, CSS, and JavaScript using fictional Solapur data.

## What It Demonstrates

* **Sign-In, Registration, Language & Verification:** Name and mobile/email sign-in or registration (with Lender/Borrower selection), TOTP/OTP verification, Privacy Policy and Terms of Use modals, and language switching across English, हिन्दी, and मराठी.
* **GPS Proximity & Saath Circles:** Uses browser geolocation (with a Solapur fallback) and an interactive Leaflet map with distance rings to group borrowers into Local, Nearby, and Outside circles.
* **Borrower Trust Breakdown & Comparison:** Displays a 0–100 context score, cash-flow and growth charts, asset details, repayment records, risk notes, and multi-profile comparison.
* **Borrower Chat, Agreement & Instalments:** Includes quick-prompt borrower messages, an interactive loan slider, risk disclosures, typed-name agreement sign-off, and instalment due/overdue status tracking.
* **Unlocked Merchant Perks:** Displays borrower-linked local shop offers strictly separate from loan principal and interest repayment, unlocked once you lend to that borrower.

## Repository Structure

* `index.html` — Page shell, modal container, and script/style entry points
* `styles.css` — Visual styling, responsive grids, charts, and layout rules
* `app.js` — Sample data, state management, map & chart rendering, localization, and lending/borrowing flows
* `Winners with judges.jpg` — Team ApnaSaath competition win photo displayed in the opening ownership notice and README

## Running the Prototype

Open `index.html` directly in a web browser, or serve the project directory over `http://localhost` for reliable geolocation and map tile loading. All figures, profiles, and transactions are fictional sample data saved locally in the browser with no real money movement.

## Ownership Warning & Reserved Rights

> **All Rights Reserved — Do Not Copy**

Everything in this product—including our original source code, user interface, **Saath Circles** concept and distance-circle mechanics, the **Perks** system, and the **overall business model**—belongs exclusively to us, and we reserve all rights over it. Only the external third-party map components belong to their respective owners. Copying, cloning, modifying, reusing, or distributing our code, features, or business model without prior written permission is strictly prohibited.

## Third-Party Components

External mapping libraries and tile services used by the prototype (Leaflet and OpenStreetMap) are not owned by us and remain subject to their own respective licenses, attribution requirements, and usage policies.
