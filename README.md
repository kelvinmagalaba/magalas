# MAGALAS

Technology Designed Around Your Business.

## Run the site

Use Node.js 22 or 24 and npm. The lockfile records the dependency versions.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). For a production check, run the commands below.

```sh
npm run build
npx tsc --noEmit
npm run start
```

## Agency and creative platform

The homepage opens on a responsive Savara website concept. This is an illustrative AI-generated mockup for the studio, not a commissioned site. JoyVite and the messaging dashboard are separate scenes. Use the arrows or swipe to move between scenes.

- The two paths on the homepage lead to selected projects and the creative platform. Visitors can start an enquiry from the header or the mobile menu. Services starts with a goal selector. The six published service categories in the company profile and enquiry forms remain intact. UI/UX belongs to the website and digital experience practice.
- The new website collection contains seven interactive, three-scene concept demos. Each has its own local URL, a customizable headline and a corresponding prompt. The phone preview uses a narrow frame. The existing 18-demo archive is available below the collection. Some archive demos need external fonts, images or scripts. The live archive gallery loads on request. Saved concepts stay on the current device.
- The creative tools include a text preview, image motion, particles, pointer effects, simulated 3D extrusion, a moving background, a contrast calculator and a reveal lens. The full Tools page can preview local images and SVGs with temporary object URLs. The original advanced text editor is below these tools.
- The Inspiration page has separate typography, hero and interface collections. The homepage and About support English and Kiswahili. Change language from the footer or mobile menu. Some interior content, example sites, prompts, and the downloadable profile use English.
- The homepage motion uses scroll position, pointer movement, intersection observers and CSS. Respect the browser’s reduced-motion setting. The main layout and styling are in components/AgencyHome.tsx and app/studio.css. Edit the studies, tool labels, service summaries and process in lib/studio.ts.
- The font files and their open licenses are in public/fonts. The original project supplies most imagery. The Savara visual, study previews and the graphic of the MAGALAS publication are new. The company profile download is optional. Set NEXT_PUBLIC_PROFILE_URL to the approved public PDF location at build time to show download links on Home, About and the footer. Leave the variable unset to hide them.

## Contact delivery

Review NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_PHONE_DISPLAY and NEXT_PUBLIC_BOOKING_URL before launch. Until the contact email is configured, the footer links to the enquiry form.

The contact handler supports the existing Supabase integration, Resend or CONTACT_WEBHOOK_URL. Keep service credentials on the server. Review app/api/contact/route.ts for the expected fields and table. With no delivery channel configured, the endpoint returns 503 for a valid enquiry. The form keeps the draft and offers a WhatsApp review link. Visitors must press Send in WhatsApp. Test delivery with the selected receiving account before launch.

## Verification

Run the production server and install Playwright separately for browser checks. The smoke test uses BASE_URL or http://127.0.0.1:3000. Set CHROMIUM_PATH to use an existing Chromium executable.

```sh
node tests/profile-smoke.cjs
```
