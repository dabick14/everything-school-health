# ESH website to-do

Working list for the Everything School Health site. Tick items off as they ship and add notes inline.
Last updated: 25 Dec 2026 (evening).

## Open from the redesign

- [ ] Merge the `fix/next-security` PR (Vercel blocks every deploy until Next.js is patched)
- [ ] Commit and merge the `content/business-plan` branch (business plan, documents, founder section)
- [x] Founder photo set (`public/photos/mercy-vanderpuije.jpg`, 157px LinkedIn thumbnail)
- [ ] Get a high-resolution headshot of Mercy (founder card, Google profile, LinkedIn)
- [ ] Confirm Mercy's title ("Founder and Lead Nurse Consultant" is used now)
- [ ] Confirm copy that claims she "oversees every school we work with" and the founder section's "her specialty" paragraph
- [ ] Decide whether to show prices (the three cost sheets disagree: GH₵150, 160 and 250 per trainee)
- [ ] Ask Christland Community School (and others) for permission to be named, plus a short quote each
- [ ] Confirm the WhatsApp number (+233 54 309 4511) and the free School Health Check wording

## SEO

Already in place: page titles and descriptions, Open Graph tags, `ProfessionalService` structured data with founder and service regions, `sitemap.xml`, `robots.txt`, one `h1` per page, alt text on every image, statically rendered pages.

### Now: foundations (needed before anything ranks)

- [x] `everythingschoolhealth.com` points at the site (Cloudflare)
- [ ] Redirect `www` to the bare domain
- [x] Add a canonical URL to every page (`alternates.canonical` in the page metadata)
- [x] Replace the default favicon with ESH icons (`app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`)
- [x] Make a branded 1200x630 share image (`app/opengraph-image.tsx`) so WhatsApp and LinkedIn previews show the ESH card instead of a cropped photo
- [ ] Verify the domain in Google Search Console (DNS TXT record in Cloudflare) and submit `/sitemap.xml`
- [ ] Import the site into Bing Webmaster Tools from Search Console
- [ ] Add privacy-friendly analytics (Cloudflare Web Analytics or Vercel Analytics) and count "Message us" clicks as conversions
- [x] Branded 404 page (`app/not-found.tsx`)

### Next: local search (the biggest win for a Ghana service business)

- [ ] Fill in the Google Business Profile from the "ESH Google Business Profile" doc in Drive, then verify it: "Everything School Health", service-area business (no street address shown), Greater Accra, Ashanti, Central and Eastern regions, phone, WhatsApp, website, services, training photos
- [ ] Ask schools ESH has trained for Google reviews (one link, sent on WhatsApp after each training)
- [ ] Use the same name, phone and website everywhere: Google, Facebook, LinkedIn company page, Ghanaian business directories
- [ ] Create an ESH LinkedIn company page, and have Mercy add the site and her ESH role to her LinkedIn profile
- [ ] Revive or create the ESH Facebook page (the business plan lists Facebook, WhatsApp and LinkedIn as channels)

### Next: content that matches what schools search for

- [ ] Check real search terms and volumes first (Search Console after a few weeks, plus a keyword tool)
- [ ] One page per service, each aimed at a search phrase:
  - [ ] `/training/first-aid-cpr`: first aid and CPR training for teachers in Ghana (full AAP course outline from the course PDF)
  - [ ] `/child-protection`: child protection policy and training for schools
  - [ ] `/school-nurses`: school nurses and health staff, including relief cover
  - [ ] `/athletic-safety`: medical cover for school sports events
  - [ ] `/supplies`: school first aid kits and clinic supplies
- [ ] `/about` page for Mercy, so searches for her name land on the site
- [x] Add `Course` structured data for the first aid course, and `FAQPage` data for the FAQ (helps AI answers even where Google no longer shows FAQ rich results)
- [ ] Turn the "free health policy checklist" into a downloadable PDF that people request on WhatsApp
- [ ] Short articles a head teacher would search for: "What is the SHEP minimum package?", "What should be in a school first aid kit?", "Does my school need a child protection policy?"
- [ ] Case studies with permission: the school, what ESH set up, and the result

### Later: authority

- [ ] Get listed or linked by school associations (for example GNACOPS) and the schools ESH has worked with
- [ ] Share training photos and posts on LinkedIn and Facebook after each session, linking back to the site
- [ ] Pitch the free government-school training to local press and education blogs
- [ ] Monthly check-in: Search Console queries, top pages, "Message us" clicks, new reviews

## ESH Office (email and dashboard)

Full plan: https://claude.ai/artifact/4d9dUXJYty8TRQLY6mWBJ4

- [x] Hosting decided: move to Cloudflare (free for commercial use)
- [x] Site live on Cloudflare as a static export (Worker `everything-school-health`, deploys on every push to `main`)
- [ ] Add `www.everythingschoolhealth.com` (custom domain or redirect to the bare domain)
- [ ] Retire the Vercel project (disconnect the repo, then delete)
- [ ] Phase 1: Cloudflare Email Routing to `everythingschoolhealth@gmail.com`, plus Gmail "Send mail as" info@ and mercy@
- [x] Phase 2 built locally in `office/` (enquiries inbox, document vault with expiry reminders, brand kit); website form saves enquiries to it
- [ ] Phase 2 launch: `wrangler login` on the account that owns the domain, create D1 database and R2 bucket, run remote migration, deploy `esh-office`
- [ ] Cloudflare Access app for `office.everythingschoolhealth.com` (allow approved emails, bypass `/api/enquiry`), then set `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` in `office/wrangler.jsonc`
- [ ] Switch the phone number in `lib/site.ts` when the new one is ready
- [x] Brand kit built in `~/Downloads/ESH Brand Kit` and Google Drive folder "ESH Brand Kit" (guidelines and Google Business Profile copy as Google Docs)
- [ ] Drag the four kit asset folders into the Drive folder
- [ ] Load the document vault with the files in `~/Downloads/ESH` (company profile, course outlines, cost sheets, proposal)
