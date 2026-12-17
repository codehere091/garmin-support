# Waymark Help Desk — B2B policy-readiness draft

This ZIP is a **B2B-only content draft**, based on the business direction previously described. It is not a guarantee of Google Ads approval.

## Critical condition
Google Ads prohibits third-party consumer technical support for consumer technology products. It allows advertising technical support services provided **exclusively to businesses**. This draft therefore states throughout the site that paid support is only for organisations, authorised business representatives, and company-owned/company-managed devices. This wording is valid only if the real business model and actual customer intake follow that restriction. Do not use it as a disguise for selling support to consumers.

## Mandatory before launch
1. Replace every `[ADD ...]`, `[INSERT ...]`, `[Registered ...]`, `[Address ...]`, `[Name ...]`, `[Number]`, `[City]`, `[email]` placeholder with verified information. Do not invent a legal entity, address, GSTIN, grievance officer, dates or contact details.
2. Verify business identity: use the exact legal name and registered address in website footer, About, Contact, policies, invoices, payment provider and Google Ads advertiser verification.
3. Configure the real business-domain email in `assets/app.js`. It currently deliberately blocks the form while the placeholder remains.
4. Connect a secure server-side form endpoint. The current static form uses `mailto:` and only opens the visitor’s email application; it does not store or submit the request to a server. Update the privacy policy for the provider and data flow after choosing the endpoint.
5. Remove or complete all review dates and add actual authors/reviewers. Do not publish invented testimonials or a “verified order” claim. The sample review carousel was removed from this draft because the source files do not provide evidence of the displayed reviews. Add reviews only with genuine records and permission.
6. Confirm service availability, response times, refund windows, tax treatment, supported device models, payment provider, data retention and all other operational claims. The uploaded archive does not contain an online checkout/payment integration; do not claim a hosted payment page exists until it is implemented and tested. Before payment, disclose the contracting entity, recipient, full amount payable, taxes and fees. Do not advertise services that cannot actually be delivered.
7. Have an Indian lawyer review the privacy, terms, refund and grievance disclosures. The existing text is a template, not legal advice.
8. If advertising outside India, review the terms, taxes, privacy/cookie consent, governing law, local consumer/business rules and support-hours statements for each target market. The source site currently states India/IST; confirm support hours and target-market terms before launch.
9. Test the live site on desktop/mobile and confirm HTTPS, HTTP 200 for AdsBot, no geo-blocking, no broken redirects, and consistent final/mobile URLs.
10. Add Google Ads / Analytics tags only after the conversion event and privacy/cookie disclosures are correctly configured. No Google Ads tag, GTM container or analytics tag was present in the uploaded ZIP.

## Files changed in this draft
- Repositioned homepage, About, Services, How it Works, Contact, Help and article CTAs for genuine business-only enquiries.
- Added an eligibility notice across pages.
- Replaced the consumer quote form fields with organisation, work email, role, fleet-size and authorisation fields.
- Reframed service cards and the Services page examples around organisation-managed deployments.
- Removed the unimplemented hosted-checkout claim from the How it Works and Terms pages.
- Removed the hard-coded testimonial carousel because the source archive did not establish that those reviews were genuine.
- Removed the JavaScript mismatch that overwrote the legal name/email with unrelated placeholders; added explicit setup placeholders.
- Removed repeated “Helpful notes before you begin” blocks that duplicated the same large text on multiple pages.
- Added a business-only eligibility clause to Terms, Refund Policy and Disclaimer.

## Google policy sources reviewed
- [Third-party consumer technical support](https://support.google.com/adspolicy/answer/13527027?hl=en)
- [Misrepresentation](https://support.google.com/adspolicy/answer/6020955)
- [Destination requirements](https://support.google.com/adspolicy/answer/6368661)
- [Data collection and use](https://support.google.com/adspolicy/answer/6020956)
- [Trademarks](https://support.google.com/adspolicy/answer/6118)

## Important limitations
- This is a content and front-end draft only. It has not been deployed, tested against the live domain, checked with Google AdsBot, or reviewed by Google.
- The original files did not contain the registered business identity, real support email, a working form backend, payment integration, review verification evidence, or the live domain. Those details cannot be safely invented.
- Google reviews the advertiser, website, ads, account and other signals together. A compliant-looking page cannot compensate for a consumer-facing service in practice.


### Testimonials
The original testimonial carousel was restored at the user's request. The archive does not prove that the names, comments, locations, dates, star ratings or customer permissions are genuine. The “Verified order” badge was removed. Before publication, verify each review, obtain permission to use the person's name and quote, and make sure the review reflects the actual service described. The supplied reviews read as individual consumer experiences, not business fleet engagements; they should not be used as B2B proof or in B2B ads unless they genuinely came from authorised business customers.
