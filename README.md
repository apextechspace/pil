# PowerAD International

Run `node build.mjs` to generate the static site in dist. Vercel uses vercel.json to build it and serve clean URLs. Use `npx vercel dev` for local routing. The former hash links still resolve.

- index.html supplies agency content. site.js handles page changes, article data, gallery filters and enquiry drafts.
- Update the domain in build.mjs before switching to the corporate domain. Keep its route list in sync with site.js.
- Set the whatsapp constant in site.js to the verified business number with international digits only. The link stays hidden until configured.
- The enquiry form prepares email drafts and copies briefs. There is no booking, payment or order backend.
- Confirm social handles, service rates, community and privacy terms and second product scope before launch. Insights are draft editorial copy. Studio imagery and AdVia mockups are illustrative.
- Assets include Montserrat (assets/OFL.txt) and GSAP 3.13.0 (https://gsap.com/standard-license/).
