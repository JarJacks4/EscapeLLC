# Escape website: Framer code components

These are the Escape site components, built in `.tsx` for Framer and styled after the v6 app:

- **Type:** Gilda Display + Work Sans.
- **Moods:** the six app moods, with the real TouchDesigner Mood Orbs.
- **Tones:** night by default, with a sun/moon toggle for day.
- **Motion:** serene fades and the app's calm motion. Reduced Motion is respected.
- **Mobile:** the components resize to their own width (container queries), so they adapt by themselves at desktop, tablet and phone breakpoints. They were tested at 390, 768 and 1440 px with no sideways scroll.

## The easy way: one file

`EscapeSite.tsx` is the **whole site in one code component**: the orb gate, nav, every page and the footer.

1. Upload the media (step 1 below).
2. In Framer, open Assets → Code → **New code file**, name it `EscapeSite`, and paste in the whole file.
3. Drag `EscapeSite` onto an empty page. Set Width to **Fill** and Height to **Fit**.
4. Publish.

Pages are hash links (`/#/home`, `/#/lucille-ai`, `/#/app-testing` …). On the canvas, the **Show page** control picks which page you preview. Use either this file or the separate components below, not both.

## What's here

| File | What it is | Goes on |
|---|---|---|
| `code/EscapeKit.tsx` | Shared tokens, mood store, Orb, FlightOrb, Wordmark (the app's Lottie), buttons, cards, FAQ, icons, `LINKS`, `MEDIA_BASE`, `API_BASE` | Add it first. It isn't placed on the canvas. |
| `code/PathGate.tsx` | **The orb gate.** Two questions ("How are you feeling?", then "What would help?"), an optional 30-second breath, and a page that says where you're headed. The orb flies into the next page. The blurred app splash sits behind it, with a mood-colored overlay. | `/` |
| `code/JourneyBanner.tsx` | "You chose Calm → Slow down" arrival banner with a mini site map. SiteNav already renders it. | Nothing to place. |
| `code/SiteNav.tsx` | Floating glass nav: a live mood orb (back to the gate), sun/moon toggle, CTA, mobile menu, the arrival banner and the landing orb | top of every page |
| `code/SiteFooter.tsx` | Footer with early access, socials, the influencer program, Marketplace, Discord, Indiegogo and the disclaimer | bottom of every page |
| `code/HomePage.tsx` | Hero with the **app splash animation**, then the features first (Mood Analyzer, Lucille, Soundscapes, Movement, Marketplace, Innerverse), check-in, how it works, privacy, welcome + founder note, rewards, CTA | `/home` |
| `code/LucillePage.tsx` | Meet Lucille, with **Talk to Lucille** in the hero | `/lucille-ai` |
| `code/LucilleTaste.tsx` | The "Talk to Lucille" card: one message, one short reply, optional voice ("Hear Lucille say it"). Used by LucillePage. You can also drop it on any page. | (optional) |
| `code/MarketplacePage.tsx` | Escape Coins: how you earn, rewards (gift cards, themes, avatar items, soundscapes), energy levels, the influencer program | `/marketplace` |
| `code/PricingPage.tsx` | Journey Pass monthly/yearly, FAQ | `/pricing` |
| `code/InnerversePage.tsx` | Coming soon: worlds, realms, avatar, quests | `/innerverse` |
| `code/BetaPage.tsx` | **Beta access.** Four-step apply flow (You → Your phone → What you'd love → Stay in touch), then a "You're #N in line" screen, Discord, Maze and FAQ | `/app-testing` |
| `code/DemoPage.tsx` | **Interactive demo with sound**, in one flow: Mood Analyzer → Lucille (voice, memory, 120+ languages) → Soundscape → Movement → Marketplace | `/app-demo` |
| `code/LegalPage.tsx` | Privacy / Terms / Cookies (one component, choose the document) | `/privacy-policy`, `/terms`, `/cookie-policy` |
| `media/` | Splash loop (mp4, webm, poster), backup orb loops in `orbs/`, the demo's sound in `demo/` (Lucille's lines and the Misty Forest soundscape) and the Innerverse world captures in `innerverse/` | upload to the bucket (step 1 below) |
| `transcode_orbs_h264.sh` | Makes H.264 copies of the orb loops (already run, so `ORB_HAS_H264 = true`) | Cloud Shell |
| `previews/` | Screenshots of every page | reference |

## Set it up in Framer (about 20 minutes)

1. **Upload the media once, in Cloud Shell.** Upload the `media` folder to Cloud Shell, then run this from inside it:
   ```bash
   gcloud storage cp -r . gs://escape-self-care-505618-escape-media/web/ --cache-control="public,max-age=31536000"
   ```
   The components already point at that folder (`MEDIA_BASE` in EscapeKit), so you don't need to upload videos into Framer.
2. **Add the code files.** In Assets → Code, click **+ → New code file** and name it exactly as the file, without `.tsx`. Start with `EscapeKit`, then `PathGate`, then the rest. Paste in each file's contents. The names matter because the files import each other (`./EscapeKit.tsx`, `./PathGate.tsx`).
3. **Create the pages** with the paths in the table above.
4. **Orb gate (`/`).** Drag in `PathGate`. Set Width to Fill and Height to 100vh. No nav or footer goes on this page.
5. **Every other page:**
   - `SiteNav` at the top. Set Width to Fill and Position to **Fixed** (top 0), and choose the **Current page**.
   - The page component, with Width Fill and Height Fit.
   - `SiteFooter` at the bottom, with Width Fill.
6. **Legal pages.** Use the same `LegalPage` on all three and set **Document** on each.
7. **Publish**, then open the site on your phone and walk through the gate once.

## One-file install: `EscapeSite.loader.tsx` + the hosted bundle

Framer would not save the full site as one code file (350 KB; its save call fails with "No save id found"). The working setup is a loader in Framer (about 39 KB, most of it the page text for crawlers) and the site itself served from the media bucket, exactly like the orb loops and the demo audio:

1. `media/site/escape-site.js` goes up with the rest of `media/` (step 1 above, the one `gcloud storage cp` line). The loader expects it at `web/site/escape-site.js` in the bucket.
2. In Framer, one code file named `EscapeSite` with the contents of `EscapeSite.loader.tsx`. Drop the component on every page (Width Fill, Height Fit; 100vh on `/`), set **Show page**, publish.
3. To change the site later: edit `EscapeSite.tsx` (the bundle is built from it), rebuild `escape-site.js`, re-upload it. The Framer file only changes when the wording of a page changes (see "Page text" below). The loader adds an hourly cache-busting query so a re-upload shows within the hour (or bump the Bundle URL in the panel to see it at once).

`EscapeSite.tsx` is the source the bundle is built from: edit it, not the loader. On Dec 11, 2026 the live Framer code file was checked against this repo: it is `EscapeSite.loader.tsx` (Framer reformats it on save). The older variants (`EscapeSite.compact.tsx`, `EscapeSite.loader.lite.tsx`, `EscapeSite.loader.v1.tsx` and `code/EscapeSite.tsx`) were removed then. They are still in git history.

## Round 2 (Oct 29): Ben's and Noah's notes, where each one lives

- **Meta Pixel (Noah).** Do **not** paste the `<head>` snippet into Framer's Site Settings. The same pixel (`1685481716363748`) is loaded by `EscapeKit` after the visitor accepts the consent bar, which is what the Cookie Policy promises; pasting it in the head as well would double-count PageViews and fire before consent. Events already wired: `PageView` (on consent), `Lead` when the beta form is submitted, `Contact` on every Discord button, `IndiegogoClick` (custom) on every Indiegogo button (home hero, beta hero, beta card, footer). They show up in Events Manager under those names.
- **Indiegogo (Ben).** Every campaign button points at `LINKS.indiegogo` in `EscapeKit.tsx`, which is a placeholder until the campaign page is live. Change that one line (or the Indiegogo link in the Beta page panel).
- **Demo sound (Ben).** The demo plays sound only once `media/demo/` is in the bucket (step 1). One clip is still to be rendered in Denise's voice: `lucille_language.mp3`, the line *"Y si prefieres, podemos hablar en español."* (chapter 2, the 120-languages moment). Until it exists the moment shows as captions only.
- **Innerverse screenshots (Ben, Noah).** Three real captures from the Unreal build are the defaults for Enchanted Forest, Sacred Temple and Crystal Cavern (`media/innerverse/`). The other three cards keep the illustrated scene until Ian's team sends captures; drop them into the page's image slots in Framer.
- **Orbs' black square (Noah).** The sphere is now masked at its own edge, so neither the square frame nor the navy ring can show, on any browser.
- Also in this build: features sit directly under the hero and the founder note is further down; nav says Marketplace; pricing is Free Preview with the later prices struck through, no trial; no creator program; American spelling throughout; the demo runs as one flow in Ben's order with the memory and language moments in chapter 2.


All outside links are already filled in from `LINKS` in EscapeKit: Indiegogo, the beta Discord, Maze, the beta Google Form fallback, the Influencer program, Instagram, TikTok and LinkedIn. **The Indiegogo link is a placeholder (indiegogo.com) until the campaign page is live**: set `LINKS.indiegogo` in EscapeKit. To change one everywhere, edit `LINKS`. Each component's panel can also override its own links.

## Lucille on the website

`LucilleTaste` and `BetaPage` call the Lucille API (`API_BASE` in EscapeKit, the `lucille` Cloud Run service):

- **`POST /v1/public/taste`**
  - One message (up to 280 characters) gets one reply of 2 to 4 sentences.
  - Limits: 3 replies per visitor per day, and 3,000 replies site-wide per day. Voiced replies are capped at 300 per day.
  - Crisis messages never reach the model. They get the app's safety reply with 988.
  - Nothing the visitor types is stored.
- **`POST /v1/public/beta-apply`**
  - Saves the application and returns the visitor's place in line.
  - If the API can't be reached, the page offers the Google Form instead.

If the API is down, the Lucille card shows a calm offline reply, so the site never shows an error. You can tune the limits with env vars on the service: `LUCILLE_TASTE_ENABLED`, `LUCILLE_TASTE_PER_VISITOR`, `LUCILLE_TASTE_DAILY_CAP`, `LUCILLE_TASTE_VOICE_DAILY_CAP` and `LUCILLE_TASTE_VOICE_ENGINES`. Set `LUCILLE_TASTE_VOICE_ENGINES=inhouse` for Denise's voice only.

## Using the mood in native Framer layers

The chosen mood and tone are mirrored to CSS variables on `<html>`. Native Framer layers can use them directly, for example a fill of `var(--esc-accent)`.

Available variables: `--esc-bg`, `--esc-bg2`, `--esc-ink`, `--esc-muted`, `--esc-faint`, `--esc-accent`, `--esc-gold`, `--esc-glowA`, `--esc-glowB`, `--esc-border`, `--esc-nav`.

`<html data-esc-mood="calm" data-esc-tone="dark">` is also set, so you can target those attributes too. The mood is saved in the visitor's browser (`localStorage: escape.site.v1`). Picking a new mood recolors every page and the orbs right away.

## Orbs

- **Shape:** each orb is clipped to its circle, tinted with the mood color the way the app's V6MoodOrb is, and fitted per loop so it sits centered.
- **Motion:** orbs animate on hover and in the nav.
- **Sources, in the order the browser tries them:**
  1. H.264 from Firebase Storage
  2. HEVC
  3. the backup loops in `MEDIA_BASE/orbs/`
  4. WebM
- **If the Firebase H.264 files ever go missing:** set `ORB_HAS_H264 = false` in EscapeKit.

## Claims trimmed for App Store / FTC safety

These figures from the intern file were removed because nothing backs them yet:

- 25M+ coins, 100K daily videos, 500+ new members a day
- 1,000+ users, 4.9/5 rating, 99.9% uptime
- 200+ languages
- 10,000+ expressions
- The 44% / 52% / 60% stats
- Brand gift cards, which implied partnerships. These are now "Partner rewards, coming soon".

"On-device, no data stored" also came out, because Lucille runs in the cloud. It's now **"Private by design · Your data is never sold"**.

Pricing shows the **Free Preview**: $0 now, with the later prices struck through. There is no free trial. The beta perk is the first year of the Journey Pass free after launch, plus a founding tester badge. "Premium" isn't used anywhere.

## Before going live, please confirm

1. **Prices.** $9.99 and $47.95 need to match App Store Connect and Google Play exactly.
2. **Legal text** is a draft. Have counsel review it, and keep "Last updated" current.
3. **Inboxes.** privacy@ and beta@escapeapp.ai need to exist, or change the links.
4. **Indiegogo.** Replace the placeholder `LINKS.indiegogo` with the campaign URL.
5. **Innerverse screenshots.** Drop real world renders into the six "shot" image slots on InnerversePage (or tell Claude and they can be added to the code).

## Page text for search engines and AI crawlers (Nov 12)

The site is drawn by JavaScript, so on its own the published HTML has no text. `EscapeSite.loader.tsx` now carries the text of every page (headings, paragraphs, lists and links). Framer pre-renders it into the HTML, so crawlers that do not run JavaScript can read each page. Visitors see the navy loading screen and then the site, as before. If the bundle fails to load, the text version shows instead of an error.

- `EscapeSite.loader.tsx`: paste into the `EscapeSite` code file in Framer (about 39 KB).
- If Framer ever refuses to save the full loader, `node make_loader.cjs --lite` in `geo/` makes a smaller one (about 27 KB) with the legal pages cut to title and summary.
- `geo/`: the scripts that build the text from the site source and test the loader. See `geo/README.md`. Re-run them and paste the loader again when the wording of the site changes.

**Every address needs the component.** Put `EscapeSite` on each Framer page and set **Show page**: `/` Home, `/lucille-ai` Lucille AI, `/community` Marketplace, `/pricing` Pricing, `/innerverse` Innerverse, `/beta-test` App testing, `/demo-app` App demo, `/privacy-policy` Privacy, `/terms` Terms, `/safety` Safety, `/delete-account` Delete account, `/consumer-health-data` Health data, `/cookie-policy` Cookies. In the browser the address decides the page, so `/community` opens Marketplace even if the setting was left on Home, and only the home page opens with the orb gate.

State on Nov 12 before the change: only `/` ran the new site; `/lucille-ai`, `/community`, `/pricing`, `/innerverse`, `/beta-test`, `/demo-app` and `/privacy-policy` still served the old native Framer pages, and `/terms`, `/safety`, `/delete-account`, `/cookie-policy` and `/consumer-health-data` returned Framer's 404.

## Bundle of Dec 4: World 3 on the Innerverse page

`media/site/escape-site.js` (278,759 bytes) is built from `EscapeSite.tsx` and replaces the live bundle (278,671 bytes, in the bucket since Nov 28, 11:59 PM). What changed, on the Innerverse page only:

- **World 3, Golden Sanctum,** shows a capture from the Unreal build (`media/innerverse/w3_sanctum.jpg`, 1600 x 900) instead of its orb, and a line from what the chapter plays: "Climb the golden gorge. Bring the water back to the dry basin, keep time on the sun-steps, hold steady on the beam and knock at the sun gate."
- "Seven worlds, one path. Three are built." stays as it is: World 3 is in the game build (Diversion dv.commit.121, Dec 3).
- The Nov 29 bundle in `Documents/ClaudeUE/polish/site_nov29` ("Two are open, the third is being built") was never uploaded and is now out of date. Don't upload it.
- Spare World 3 captures for later: `w3_falls.jpg`, `w3_vista.jpg`, `w3_river.jpg` (same size).
- The loader (`EscapeSite.loader.tsx` and the lite one) carries the new World 3 line for crawlers. `geo/regen.sh` passed (server render of every page, unpacking, the browser with JavaScript on, off and with the bundle blocked). `geo/test/w3card.cjs` checks the World 3 card at 1280 and 390 px: the capture loads, the new line shows, no sideways scroll.

Upload (Cloud Shell), the pictures first and then the bundle: upload the four `media/innerverse/w3_*.jpg` files and `media/site/escape-site.js` (as `~/escape-site.js`; check `ls -l ~/escape-site.js` shows 278759), then
`gcloud storage cp ~/w3_sanctum.jpg ~/w3_falls.jpg ~/w3_vista.jpg ~/w3_river.jpg gs://escape-self-care-505618-escape-media/web/innerverse/ --cache-control="public,max-age=31536000"`
`gcloud storage cp ~/escape-site.js gs://escape-self-care-505618-escape-media/web/site/escape-site.js --cache-control="public,max-age=300"`
Then paste `EscapeSite.loader.tsx` into the `EscapeSite` code file in Framer and publish (it only changes the text crawlers read; visitors get the new bundle within the hour either way). Leave the **World 3 shot** control in Framer empty: a picture dropped there wins over the bundle's default.
To go back to the Nov 28 build: `git show HEAD:media/site/escape-site.js > escape-site-prev.js`.

## Trailer update of Nov 28 (evening)

The trailer's mood check-in now reads "color" (US spelling; the shot was taken again from the game after the fix). Same file names, new contents: `media/innerverse/innerverse_trailer_1080.mp4` (17,115,514 bytes) and `media/innerverse/innerverse_trailer_720.mp4` (7,437,173 bytes).

The bucket lets browsers and Google's cache keep media for a year, so uploading over the old files alone would leave anyone who already played the trailer, and Google's cache, on the old one. The bundle therefore asks for them as `innerverse_trailer_1080.mp4?v=2` and `innerverse_trailer_720.mp4?v=2`. `media/site/escape-site.js` (278,671 bytes) differs from the Nov 28 bundle only in those two addresses. The loader is unchanged (regen.sh: 496 checks, the SSR test and the browser test pass; `geo/test/ivtrailer.cjs` checks the addresses at 1280 and 390 px), so there is nothing to paste in Framer.

Upload (Cloud Shell), the videos first and then the bundle (the other way round, someone could fetch `?v=2` while the old video is still up, and Google's cache would keep it under the new address): remove old copies with `rm -f ~/innerverse_trailer_*.mp4 ~/escape-site*.js`, upload the two trailer files and `media/site/escape-site.js`, check `ls -l ~/innerverse_trailer_*.mp4 ~/escape-site.js` shows 17115514, 7437173 and 278671, then
`gcloud storage cp ~/innerverse_trailer_1080.mp4 ~/innerverse_trailer_720.mp4 gs://escape-self-care-505618-escape-media/web/innerverse/ --cache-control="public,max-age=31536000"`
`gcloud storage cp ~/escape-site.js gs://escape-self-care-505618-escape-media/web/site/escape-site.js --cache-control="public,max-age=300"`
The next time a video is replaced: upload it, raise its `?v=` in `EscapeSite.tsx` (search "innerverse_trailer"), rebuild the bundle and upload it.

## Bundle of Nov 28: the Innerverse page

`media/site/escape-site.js` (278,663 bytes) is built from `EscapeSite.tsx` and replaces the Nov 13 bundle once uploaded. What changed:

**Fix, Nov 28 afternoon (upload `escape-site.js` again and paste the loader again):** the Innerverse page's "Join the test group" buttons went to `/app-testing?for=innerverse`, which is not a Framer page, so they opened Framer's 404. They now go to `/beta-test?for=innerverse`, the App testing page, checked by clicking them in the test browser at 1280 and 390 px. `geo/extract.cjs` now keeps a query when it maps a path, so the crawler text links the same page. The first upload of the day was 278,512 bytes; this one is 278,663 (it also carries the App Store link below).

**App Store link, Nov 28 afternoon:** the App Store badge on the home page's closing card and in every footer now opens Escape's App Store page (`LINKS.appStore`: https://apps.apple.com/app/escape-ai-self-care-companion/id6751171187, Escape Enterprises; no country in the path, so Apple opens the visitor's own storefront) in a new tab. Google Play stays "coming soon". Two lines that said "when Escape opens on iOS and Android" now say Escape is on the App Store for iPhone and Android is in testing (footer box and the home page's closing card). The crawler text links the App Store page too.

- **Innerverse page, rebuilt from the game as it is:** the orb and "The same journey, as a game", with **Join the test group** and **Watch the trailer**; the one-minute trailer (720p on phones, 1080p from 900 px wide, loaded only when played); "Play what you practice"; the three worlds (World 1 Fog of Disillusionment, World 2 Verdant Sanctuary, World 3 Golden Sanctum); the path of worlds and "Four on the way"; stills from chapter one; the realms (Lava Floor Stomp, with Obstacle course and Waterslide race marked "In development"); one account across the app and the game; questions; "Play it first". Every picture is a capture from the current build.
- **World shots are Framer controls.** World 3 shows its orb until there is a capture: drop a Golden Sanctum screenshot into the component's **World 3 shot** control in Framer, no rebuild needed. The World 3 line is in `EscapeSite.tsx` (search "Golden Sanctum").
- **Join the test group:** every Innerverse button goes to `/beta-test?for=innerverse`. That page then scrolls to the sign-up form with **Play the Innerverse** already ticked, and its intro says the visitor is joining the test group for the app and the game. The form now sends at most 7 goals (the server's limit).
- **Elsewhere on the site:** "soon" is gone from the Innerverse in the nav and footer; the home page card, the quick-page card and the tired-mood suggestion now describe the game in testing.
- `EscapeSite.loader.tsx` and the lite version were regenerated with `geo/regen.sh` (496 checks, the SSR test and the browser test pass). Paste the full loader into Framer and publish so crawlers read the new page.

Upload (Cloud Shell): upload the 16 new files in `media/innerverse/` (the trailer in 1080p and 720p, its poster, eight chapter-one stills, the arena still, three UI stills and `w2_bridge.jpg`) into a folder `~/innerverse`, and `media/site/escape-site.js` as `~/escape-site.js` (check `ls -l ~/escape-site.js` shows 278663), then
`gcloud storage cp ~/innerverse/* gs://escape-self-care-505618-escape-media/web/innerverse/ --cache-control="public,max-age=31536000"`
`gcloud storage cp ~/escape-site.js gs://escape-self-care-505618-escape-media/web/site/escape-site.js --cache-control="public,max-age=300"`
To go back to the Nov 13 build: `git show 5ceace7:media/site/escape-site.js > escape-site-prev.js`.

## Bundle of Nov 13

`media/site/escape-site.js` (283,047 bytes) is built from `EscapeSite.tsx` and replaces the Nov 12 bundle once uploaded. What changed:

- **Footer:** the Instagram, TikTok, Facebook and LinkedIn links are round icon buttons now instead of text. The icons are Font Awesome Free brand icons (CC BY 4.0, credited in the source), used exactly as published. Each button keeps its name for screen readers and as a hover title.
- **App testing (beta) page:** the "Back us on Indiegogo" button in the Discord card at the bottom is gone. The one at the top of the page and the footer link stay.

- **Privacy Policy** (updated Nov 13): the app-store age signal is used only to confirm you are 18 or older, and "Children and teens" is now "Adults only".
- **Safety & Crisis Protocol** (updated Nov 13): typed messages are checked on the phone before they leave it, and the phone checks the transcript of spoken ones. On the servers every message is checked before Lucille's AI writes a reply; spoken messages are transcribed by OpenAI first. Two lines the app doesn't do for adults came out: the break suggestion (teen-only in the app) and the refusal of romantic and sexual content (not in Lucille's prompts).
- `EscapeSite.loader.tsx` and the lite version were regenerated with `geo/regen.sh` (all tests pass). Paste the full loader into Framer and publish so crawlers read the new wording.
- `legal/*.pdf` were printed again from the same text, so they match the site.

Upload (Cloud Shell): remove old copies with `rm -f ~/escape-site*.js`, upload `media/site/escape-site.js`, check `ls -l ~/escape-site.js` shows 283047, then
`gcloud storage cp ~/escape-site.js gs://escape-self-care-505618-escape-media/web/site/escape-site.js --cache-control="public,max-age=300"`.
To go back to the legal-only build from earlier today: `git show 7482bf3:media/site/escape-site.js > escape-site-prev.js` (the Nov 12 file is `1b37ab9`).

## Bundle of Nov 12

`media/site/escape-site.js` (280,746 bytes) is built from `EscapeSite.tsx` and replaces the Nov 11 bundle once uploaded. What changed:

- **Wording.** The orb gate and the arrival banner no longer say "7 days free" or "3-minute video". They now say the pass is free during the preview and that the demo is 90 seconds in five chapters.
- **Phone menu.** The menu sheet lost its position and background to the glass style, so the page showed through it and its right edge was cut off. It now sits under the nav bar with a solid background, and the page behind it does not scroll while it is open.
- **The Nov 9 phone fixes**, which were in the source but had never been uploaded: buttons wrap on narrow screens, larger tap targets in the footer, a "Follow Escape" heading over the social links, readable form fields in the day theme.

Upload (Cloud Shell): remove old copies with `rm -f ~/escape-site*.js`, upload `media/site/escape-site.js`, check `ls -l ~/escape-site.js` shows 280746, then
`gcloud storage cp ~/escape-site.js gs://escape-self-care-505618-escape-media/web/site/escape-site.js --cache-control="public,max-age=300"`.
To go back, upload the previous file from git: `git show 5b0bafd:media/site/escape-site.js > escape-site-prev.js`.
