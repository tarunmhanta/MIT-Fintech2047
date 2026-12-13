# ApnaSaath (अपना साथ)

**Apne log, apna bharosa.**

A hyperlocal community lending prototype created for **Fintech2047 — FinSmart Product** (Social & Crowd Lending), built with standard HTML, CSS, and JavaScript using fictional Solapur data[span_0](start_span)[span_0](end_span)[span_1](start_span)[span_1](end_span)[span_2](start_span)[span_2](end_span)[span_3](start_span)[span_3](end_span).

## What It Demonstrates

* **Sign-In, Language & Verification:** Name and mobile/email sign-in or registration (with Lender/Borrower selection), TOTP/OTP verification, Privacy Policy and Terms of Use modals, and language switching across English, हिन्दी, and मराठी[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span).
* **GPS Proximity & Saath Circles:** Uses browser geolocation (with a Solapur fallback) and an interactive Leaflet map with distance rings to group borrowers into Local, Nearby, and Outside circles[span_6](start_span)[span_6](end_span).
* **Borrower Trust Breakdown & Comparison:** Displays a 0–100 context score, cash-flow and growth charts, asset details, repayment records, risk notes, and multi-profile comparison[span_7](start_span)[span_7](end_span).
* **Borrower Chat, Agreement & Instalments:** Includes quick-prompt borrower messages, an interactive loan slider, risk disclosures, typed-name agreement sign-off, and instalment due/overdue status tracking[span_8](start_span)[span_8](end_span).
* **Unlocked Merchant Perks:** Displays borrower-linked local shop offers strictly separate from loan principal and interest repayment, unlocked once you lend to that borrower[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span).

## Repository Structure

* `index.html` — Page shell, modal container, and script/style entry points[span_11](start_span)[span_11](end_span)
* `styles.css` — Visual styling, responsive grids, charts, and layout rules[span_12](start_span)[span_12](end_span)
* `app.js` — Sample data, state management, map & chart rendering, localization, and lending/borrowing flows[span_13](start_span)[span_13](end_span)[span_14](start_span)[span_14](end_span)

## Running the Prototype

Open `index.html` directly in a web browser, or serve the project directory over `http://localhost` for reliable geolocation and map tile loading. All figures, profiles, and transactions are fictional sample data saved locally in the browser with no real money movement[span_15](start_span)[span_15](end_span).

## Code Ownership & Reserved Rights

> **All Rights Reserved**

The original source code in this repository belongs to us, and we reserve all rights over it. In addition, the **Saath Circles** concept and distance-circle features, the **perks** system and mechanics, and the **overall business model** are proprietary and reserved by us. Copying, modifying, reusing, or distributing our code, features, or business model without prior written permission is not permitted.

## Third-Party Components

External mapping libraries and tile services used by the prototype (such as Leaflet and OpenStreetMap) are not owned by us and remain subject to their own respective licenses, attribution requirements, and usage policies.
