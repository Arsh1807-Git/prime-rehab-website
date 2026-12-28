# Prime Rehab & Physiotherapy Clinic

## View the design

Open Prime-Rehab-Preview.html in Chrome or Edge. All public booking buttons open WhatsApp at the number in lib/clinic.ts. Visitors review and send a draft in English or Hindi. No public booking form is shown and no WhatsApp request is stored in Supabase. The clinic confirms availability directly. The WhatsApp link works without environment variables.

## Run the full application

Use Node.js 24 LTS and npm. In the extracted folder, run these commands in PowerShell.

    Copy-Item .env.example .env.local
    npm.cmd install
    npm.cmd run dev

Open http://localhost:3000 and /hi for Hindi. Each header destination has a separate route. The other routes are /about, /treatments, /physiotherapist, /home-visits, /gallery and /contact. Prefix each with /hi for Hindi. The admin login is at /admin. On macOS or Linux use cp and npm. Commit the generated package-lock.json after a successful install and review dependency updates. Never commit .env.local.

The default is a private draft. Leave PUBLISH_REVIEWED=false until the clinical, identity and image checks below are complete. This disables indexing, appointment submissions and admin data access. Use private deployment protection as well, since robots settings do not restrict access.

## Optional legacy Supabase setup for the separate admin system

1. Use a dedicated Supabase project. Run schema.sql once in its SQL editor. The table has row-level security enabled and no direct client policies. Only server routes use the service role. The unique index blocks repeated active requests at the same time for the same normalized phone number. The trigger limits requests by number to five per 15 minutes.
2. In Supabase Auth disable public self-registration and create a staff account with a strong unique password. Copy its Auth UUID into ADMIN_USER_IDS. Separate additional UUIDs with commas. Keep staff accounts individual. Remove IDs immediately when access changes.
3. Fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY with the project URL and public anon key. Set SUPABASE_SERVICE_ROLE_KEY in server-only environment settings. Never use a NEXT_PUBLIC prefix for that secret. Set SITE_URL to the exact browser origin without a trailing slash.
4. For a private integration test, use a separate test database with synthetic data and PUBLISH_REVIEWED=true on localhost only. Restart after editing settings. Check that a future request appears as requested, the same phone and time is rejected, a staff user can change status and an unlisted account cannot read records. Test logout, failed credentials and connection loss. Check the Supabase anon role cannot list or insert rows.
5. A preferred time is not reserved. Check schedules and call the patient before confirming. Status changes do not send messages. WhatsApp links open a generic inquiry only. A patient must send the message manually. No medical details are included in URLs. Statuses are requested, confirmed, cancelled and completed. All displayed times are IST.

## Content and approvals

- The clinic phone is +91 80524 46256. Edit lib/clinic.ts for the contact number with country code, WhatsApp number, email, social links, opening hours, weekly holidays, consultation fees, home visit charges, registration number, image paths and address. Include descriptive labels in free-text values. Enter only trusted links. Use the Google Maps embed URL for mapEmbed and a verified directions URL for directions. Confirm the street spelling, locality, postal code and map pin before setting addressVerified to true. The current site shows only Sohawal, Ayodhya.
- Check Dr. Mohd Kashif Sabeel Khan's exact professional name, BPT qualification, experience, registration and permitted title. Verify the listed services, including invasive procedures, with the practitioner. Obtain professional approval of both language versions before public release. No certifications or reviews were inferred.
- lib/data.ts holds service rows in matching order for English and Hindi. Keep slugs stable. The remaining bilingual copy and body-area links are in lib/render.ts. This renderer accepts trusted editorial text only. Do not insert patient submissions or untrusted HTML. Styling is in public/site.css. Interaction logic is in public/interact.js. The Next.js entry and Framer Motion wrapper live in app/[[...path]]. The admin dashboard uses Tailwind CSS.
- public/logo.png is the blue and green running figure supplied by the clinic. It is shown beside the typeset clinic name. doctor.png, clinic.png and entrance.png are supplied photographs. therapy.webp and home.webp are AI-generated illustrations, not actual clinic sessions or endorsements. Approve or replace them before publishing. Only add photographs and reviews with permission. Add gallery entries as [path, English caption, Hindi caption]. Add reviews as objects with quote, hindi and author. Empty sections for patient reviews and real session photos have no sample data.
- Clinical review references include [NHS physiotherapy](https://www.nhs.uk/tests-and-treatments/physiotherapy/), [NCCIH cupping](https://www.nccih.nih.gov/health/cupping) and [Cleveland Clinic dry needling](https://my.clevelandclinic.org/health/treatments/16542-dry-needling). The body explorer directs visitors to services without making a diagnosis.

## Test and deploy on Vercel

    npm.cmd test
    npx.cmd playwright install chromium
    npm.cmd run test:browser
    npm.cmd run build
    npm.cmd start

The browser tests regenerate the offline file. Set CHROME_PATH to an installed Chrome executable to use it in place of bundled Chromium. Run npm run offline to regenerate the standalone preview after changes. npm run preview serves the design only on 127.0.0.1 port 4173. It has no server submission endpoint.

1. Use the project folder as a private Git repository. Exclude the offline HTML if desired. Import into Vercel with the Next.js preset and use npm run build so the Lucide generation script runs. Configure environment variables separately for production and preview. Protect staging and keep real patient information out of development and preview deployments.
2. Before launch, finish the approvals above. Define a patient privacy notice, appropriate data retention/deletion process, backups, staff access controls and incident response. Add edge rate limits on /api/appointments and /api/admin. Do not log request bodies or credentials. Verify HTTPS and restrict deployment access during testing.
3. Set SITE_URL to the final HTTPS origin and PUBLISH_REVIEWED=true after approval. Rebuild and deploy. Verify /robots.txt, /sitemap.xml, social preview, all links, contact methods and a full request-to-confirmation on the production domain with synthetic data. Run Lighthouse mobile and desktop on the production build, targeting 90 or better. Check font wrapping, keyboard focus, reduced motion and slow network behavior.
4. If booking fails, disable it by clearing ADMIN_USER_IDS and redeploying while you investigate. The form will indicate that online requests are unavailable.

## Verification scope

The standalone rendering, bilingual service data, browser interactions, form validation, and WhatsApp destinations were tested locally. A production build, Supabase integration, live deployment and Lighthouse scoring still require an online environment and configured accounts.
