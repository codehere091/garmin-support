# Waymark Help Desk — Audit of uploaded website ZIP

Audit scope: 21 HTML pages, `assets/app.js`, `assets/style.css`, local images and internal links in the supplied archive. This is a code/content review, not a live-site or Google Ads account review.

## Overall assessment
**Original ZIP: not ready for Google Ads.** The most important risk is the paid consumer technical-support business model described by the site. Google Ads policy prohibits third-party technical support for consumer technology products, including software installation, maintenance, troubleshooting and connectivity help. The documented exception is technical support advertised exclusively to businesses.

The uploaded site addresses individual GPS owners, hikers, weekend campers and family members, and markets paid pairing, map-update, app setup, reset and backup help. That makes the consumer technical-support restriction directly relevant. A manufacturer-independence disclaimer or brand-name removal does not change the customer/service nature.

## Findings by severity

### Critical — service category
- `index.html`: “people who own handheld GPS units,” individual-owner use cases, quote CTA, and consumer-oriented service messaging.
- `services.html`: pairing, connectivity, companion app installation, map transfers, resets and data backup offered to individual device owners.
- `about.html`, `how-it-works.html`, `help.html`, `contact.html`, `articles.html` and all five article pages funnel individuals toward a paid guided-support quote.
- `terms-of-service.html` also describes support services without limiting eligibility to organisations.

**Fix:** only the actual B2B business model is potentially eligible for the B2B exception. The business must provide the technical-support service exclusively to organisations through authorised representatives, for devices owned or managed by those organisations. Do not accept consumer enquiries or personal-device support if advertising under this exception.

### Critical — identity placeholders and conflicting JavaScript
- `about.html`: `[Registered business name]`, `[Address, City, State, PIN]`, `[Number]`, `[Name, email]`.
- `contact.html`: `[Registered business name, address, GSTIN]`, `[Address, City, State, PIN]`, `[Number]`, `[Name, email]`.
- Legal pages contain `[date]`, `[grievance email]`, `[refund email]`, `[concerns email]`, `[City]` and other unresolved fields.
- `assets/app.js` originally sets `legal` to `[Registered business name, address, EIN]` and `email` to `support@example.com`, then overwrites `.legal` and `.mail` elements across every page. The HTML uses `support@example.in`, so the displayed email changes after JavaScript runs. “EIN” is also the wrong placeholder convention for an India-based business identity; use the real applicable registration details only.

**Fix:** insert the actual registered legal name, registered address, applicable registration/GSTIN, real domain email, grievance contact and genuine dates consistently across every page and all Google Ads verification/payment records. Do not invent or publish sample placeholders.

### High — form is not a real website submission
- `contact.html` has no server-side form action or endpoint.
- `assets/app.js` intercepts submission and navigates to `mailto:`. This depends on the visitor having a configured email app and does not submit/store a lead on the website.
- No backend integration is included in the ZIP.

**Fix:** connect a secure form processor/backend, add server-side validation and anti-spam controls, explain the provider/data processing in the privacy policy, and test actual receipt. Until then, label the mailto behaviour honestly and do not imply that a server-side form submission is complete.


### High — payment functionality is described but is not included in the archive
- The original `how-it-works.html` and `terms-of-service.html` describe a secure hosted payment page/payment provider, but the supplied ZIP contains no checkout page, payment-provider SDK, integration endpoint or payment links.
- A business must not tell users that hosted checkout or card-data handling is implemented unless it is genuinely configured and tested.

**Fix:** use a real invoicing/payment flow and describe it accurately. Before payment, disclose the contracting entity, recipient, currency, total price, applicable taxes and any extra fees. The B2B draft now removes the unsupported hosted-checkout claim; implement and test the actual payment process before launch.

### High — unsupported testimonials and trust claims
- `assets/app.js` hard-codes four named reviews, US cities, dates in 2026, five-star ratings and “Verified order” labels.
- The ZIP does not contain review source records, consent records, order references or evidence supporting “verified.”
- The original site presents the reviews as real social proof while the business identity/contact details are still placeholders.

**Fix:** remove the testimonials unless each review is genuine, attributable, supported by an actual customer/order record, and published with permission. Never invent or relabel sample testimonials as verified.

### High — contradictory business and geographic claims
- Most pages describe an India/IST business and the Terms refer to applicable tax treatment.
- Review cards show US locations.
- If the advertiser intends global delivery, the website does not explain the countries served, currency, taxes, time zones, legal entities or market-specific terms.

**Fix:** clearly define the actual service countries, customer eligibility, operating hours, currency, taxes and contracting entity. Do not use sample US reviews as a substitute for genuine international presence.

### Medium — legal and privacy pages are unfinished templates
- Privacy, Terms, Refund and Cookie pages explicitly say they are templates needing legal review.
- Legal pages still include unresolved dates and contact fields.
- The Privacy Policy says no non-essential cookies are used. The archive contains no Google Ads tag, GTM container or analytics tag, but it loads Google Fonts from Google domains; disclose third-party requests accurately in the final privacy notice.
- If Google Ads/Analytics tags are added, revise the cookie/privacy disclosures and implement any consent requirements applicable to the actual target markets before enabling tracking.
- The refund policy promises 2/5/7-working-day processing and a 7-day request window; verify that the business can consistently honour these commitments.

**Fix:** have the policies reviewed by a qualified lawyer and align them with actual data flows, service delivery, refund operations, tax treatment, dispute process and countries served.

### Medium — editorial quality and content transparency
- Five articles show unresolved `Last reviewed: [date]` placeholders.
- The Editorial Policy claims manufacturer-documentation review and hands-on checks, but the articles do not identify authors, technical reviewers, linked source documents or model/firmware applicability.
- The same “Helpful notes before you begin” text block is repeated on 13 pages, creating substantial template duplication.

**Fix:** publish real dates, actual author/reviewer information, direct manufacturer-source links, model/firmware limitations and correction history. Remove duplicated filler and keep each page useful and specific.

### Medium — business pricing details
- The website promises fixed quotes before payment, which is a good transparency practice.
- There is no public price range or clear sample quote. The full amount payable, including applicable taxes and fees, must be disclosed before the business approves payment.

**Fix:** document how quotes are calculated, clearly itemise fees and applicable taxes, state whether any setup/diagnostic/remote-session charges apply, and ensure the final payment screen matches the approved quote.

### Low — technical and navigation checks
- Internal relative links: no missing links found in the static archive.
- Duplicate IDs: none found.
- Images missing `alt` attributes: none found.
- Broken in-page anchors: none found.
- `robots.txt`, `sitemap.xml` and `404.html` were not included; a human-readable `sitemap.html` exists. These are housekeeping/SEO items, not the main Google Ads policy blocker.
- Static HTML links to Google Fonts; no Google Ads, Google Tag Manager or Analytics tracking script is present.
- The archive can be parsed locally, but HTTP 200, HTTPS, redirects, mobile rendering on a live host, geographic accessibility and AdsBot crawlability cannot be verified from a ZIP.

## Trademark assessment
The original articles mention Garmin, GPSMAP, eTrex, Garmin Express, Garmin Connect and Garmin Explore and contain an independence disclaimer. The supplied image files do not visibly use a Garmin logo in the contact-sheet review. Google’s trademark policy considers trademark use in ad text and whether it is confusing or misleading; descriptive use on an informative landing page is not automatically prohibited. Keep any references strictly descriptive, avoid manufacturer logos/brand-like visual identity, and never imply authorisation. This does **not** override the third-party consumer technical-support policy.

## What this B2B draft changes
The accompanying B2B draft changes customer framing, CTAs, service summaries, contact-form fields and legal scope language to business-only. It removes the unsubstantiated review carousel, removes the shared duplicated helper block, and eliminates the mismatched JavaScript placeholders. It intentionally leaves setup placeholders where the original archive did not provide verified legal/contact details.

## Go-live decision
Do not launch Google Ads until: (1) the business genuinely serves organisations exclusively; (2) every identity/date/contact placeholder is replaced with verified facts; (3) the secure lead form is connected and tested; (4) all legal policies and prices reflect real operations; (5) the live domain passes browser, mobile, HTTP/HTTPS, redirects and AdsBot access tests; and (6) the advertiser’s Google Ads account verification and ad copy match the website. Approval cannot be guaranteed.

## Official Google Ads policy references checked
Checked on **13 December 2026**. The English Google Ads Help Centre pages state that the English version is the enforcement reference.

1. [Third-party consumer technical support](https://support.google.com/adspolicy/answer/13527027?hl=en) — third-party consumer technical support is disallowed; the listed examples include troubleshooting, installations and maintenance; technical support services provided exclusively to businesses are allowed. Google says this policy does not lead to immediate suspension without prior warning and that a warning of at least 7 days will be issued before suspension.
2. [Misrepresentation](https://support.google.com/adspolicy/answer/6020955) — do not hide or misrepresent business identity, imply false affiliation, offer services that cannot be delivered, or use an inaccurate business name. Google says egregious unacceptable-business-practice violations may result in suspension without prior warning.
3. [Destination requirements](https://support.google.com/adspolicy/answer/6368661) — the destination must work, match the ad, be crawlable by AdsBot, be accessible in targeted locations and be easy to navigate.
4. [Data collection and use](https://support.google.com/adspolicy/answer/6020956) — personal data collection needs appropriate purpose disclosure and security; sensitive identifiers/payment details must not be collected over an unsecured page.
5. [Trademarks](https://support.google.com/adspolicy/answer/6118) — confusing or deceptive use of trademarks in ads can be restricted; informative landing pages can use marks descriptively in qualifying circumstances. This does not override the technical-support restriction.

This review interprets these policies against the contents of the uploaded ZIP. It is not a Google pre-clearance, legal opinion, live-domain scan or Google Ads account inspection.


### Testimonials — restored from the supplied original website
- The homepage customer-feedback carousel and the four review entries from the original archive have been restored.
- The unsupported “Verified order” labels were not restored because the archive did not include order records or other verification evidence.
- The reviewers are presented in the original content as individual outdoor users. They are not evidence of business fleet engagements. For a B2B-only Google Ads campaign, replace them with genuine testimonials from authorised business customers if available, or remove them before launch. Do not invent business names, titles, quotes, star ratings or verification claims.
