# Swiss Bürgerquiz – iOS & Android app

A gamified practice quiz for the Swiss naturalisation test and interview, covering all 26 cantons in German, French and Italian (with English help), packaged with [Capacitor](https://capacitorjs.com) so the same code ships to the App Store and Google Play.

**Already done in this project**
- iOS and Android projects (`ios/`, `android/`) with app icon, splash screens (light and dark) and notification icon
- Works fully offline: fonts and questions are bundled
- Progress saved with native storage, so it survives app updates
- Haptic feedback, and an optional daily reminder with a day-streak counter
- iOS privacy manifest and export-compliance flag; Android's restricted exact-alarm permission removed
- Privacy policy page (`docs/privacy.html`), store texts (`STORE-LISTING.md`), and a GitHub Actions build that produces an Android test APK

---

## Step 0 · Before anything else (15 minutes)

1. **App ID:** `com.swissbuergerquiz.app` (set in `capacitor.config.json`, Xcode and `android/app/build.gradle`). It can never change after the first upload. ✅ Done
2. **Contact details:** `swissbuergerquiz@gmail.com` is in `docs/privacy.html`. ✅ Done
3. **Publish the privacy policy** so it has a public URL:
   - Create a GitHub account and a new repository, then upload this whole folder (without `node_modules`).
   - In the repository: **Settings → Pages → Source: Deploy from branch → Branch `main`, folder `/docs`**.
   - Your URL is `https://swissbuergerquiz.github.io/swiss-buergerquiz/privacy.html`. You'll paste it into both stores. ✅ Done

## Step 1 · Test on your own phone

**Android (easiest, no computer setup):** pushing to GitHub runs the *Android test build* workflow. Open **Actions → latest run → Artifacts**, download the APK, send it to your Android phone and install it (allow "install unknown apps").

**iPhone:** you need a Mac (see Step 3). Connect the iPhone, run `npm run ios`, pick your phone in Xcode and press ▶.

## Step 2 · Google Play

1. **Create a developer account** at play.google.com/console. It costs USD 25 once and needs ID verification.
   - New *personal* accounts must run a **closed test with at least 12 testers for 14 days in a row** before you can publish. Ask friends from your naturalisation course to join; they install via a Play Store link.
   - An *organisation* account (needs a D-U-N-S number) skips this rule.
2. **Install Android Studio** (free, Windows/Mac/Linux) and Node.js 22.
3. In this folder, run:
   ```
   npm install
   npm run android
   ```
   Android Studio opens. Choose **Build → Generate Signed App Bundle → Android App Bundle**, create a new upload keystore, and build `app-release.aab`.
   **Back up the keystore file and its passwords.** Without them you cannot publish updates.
4. In Play Console: **Create app** → name *Swiss Bürgerquiz*, default language German (Switzerland), App, Free. Later, under **Store presence → Main store listing → Manage translations**, add French and Italian.
5. Complete **App content**: privacy policy URL, Ads = No, App access = no login needed, Content rating questionnaire, Target audience 18+, Data safety = no data collected (see `STORE-LISTING.md`), Government apps = **No**. Because the app covers government topics, Google requires the non-affiliation disclaimer and source links in the description; they're already in the listing text.
6. **Store listing:** texts from `STORE-LISTING.md`, the icon from `assets/icon-only.png` (resize to 512 px), a 1024×500 feature graphic and at least 2 phone screenshots.
7. **Testing → Closed testing:** upload the `.aab`, add your 12+ testers, wait 14 days, then **Apply for production**. Review usually takes a few days.
8. **Set up the paid unlock** (the app is a free download; 20 questions are free, the rest is unlocked by one in-app purchase):
   - **Setup → Payments profile:** create a merchant profile with your bank account so Google can pay you. Google keeps 15% of sales (on your first USD 1 million a year).
   - The product can only be created after a build containing the purchase code has been uploaded (step 7 does that).
   - **Monetize with Play → Products → One-time products → Create:** product ID **`full_access`** (must match exactly), name and description from `STORE-LISTING.md`, price e.g. CHF 6.90 (Google suggests prices for other countries), then **Activate**.
   - **Setup → License testing:** add your own Google account and your testers' emails. Their purchases are free test purchases. Test with the app installed from the closed-test Play Store link. The GitHub test app can't buy; it has a "Testversion: ohne Kauf freischalten" button instead.

## Step 3 · Apple App Store

1. **Get a Mac** with the latest Xcode (free from the Mac App Store). If you don't own one, options are borrowing one, renting a cloud Mac (e.g. MacinCloud), or a cloud build service like Codemagic, which builds and uploads from this repository without a Mac.
2. **Join the Apple Developer Program** at developer.apple.com/programs. It costs USD 99 per year, and identity verification can take 1–2 days.
3. On the Mac, in this folder:
   ```
   npm install
   npm run ios
   ```
   Xcode opens. Select the **App** target → **Signing & Capabilities** → tick *Automatically manage signing* and choose your team.
4. In **App Store Connect** (appstoreconnect.apple.com): **My Apps → + → New App**, platform iOS, name *Swiss Bürgerquiz*, primary language German, bundle ID = your app ID, SKU anything (e.g. `swiss-quiz-1`). Add French and Italian as extra languages under **App Information → Localizations**.
5. In Xcode: choose **Any iOS Device**, then **Product → Archive → Distribute App → App Store Connect → Upload**.
6. In App Store Connect fill in:
   - texts, keywords and review notes from `STORE-LISTING.md`
   - screenshots for 6.9" iPhone (1320×2868) and 13" iPad (2064×2752). Take them in the Xcode simulator with ⌘S.
   - privacy policy URL, App Privacy = *Data Not Collected*, age rating, price Free (the unlock is the in-app purchase)
7. **Set up the paid unlock** before you submit:
   - **Business → Agreements:** accept the *Paid Apps* agreement and add bank and tax details. Purchases don't work until it is active.
   - Enrol in the **App Store Small Business Program** (developer.apple.com/app-store/small-business-program) so Apple keeps 15% instead of 30%.
   - In your app: **Monetization → In-App Purchases → +** → type **Non-Consumable**, product ID **`full_access`**, price e.g. CHF 6.90, display name and description in German, French and Italian (from `STORE-LISTING.md`), and a screenshot of the unlock screen for the reviewer.
   - To test, create a tester under **Users and Access → Sandbox** and sign in with it on your iPhone (Settings → App Store → Sandbox Account).
   - A first in-app purchase must be submitted together with an app version: on the version page, add `full_access` under **In-App Purchases**.
8. Select the uploaded build, then **Add for Review → Submit**. Reviews usually take 1–3 days.

**Avoiding rejection.** Apple sometimes rejects apps that look like a website in a wrapper (guideline 4.2). This app has offline play, native storage, haptics and local notifications, which helps. If Apple still asks for more native value, reply in Resolution Center describing those features. Never claim to be official: the in-app disclaimer and listing text already handle this, and don't use a cantonal coat of arms or the Swiss cross as the icon; Swiss law protects them.

## Step 4 · Updating questions

Questions live in `src/data/`. In every question the first answer is the correct one; the app shuffles them. Every hand-written question has a `src` link to the page that confirms it.

| File | Contents |
|---|---|
| `federal.js`, `federal-extra.js` | The first 96 federal questions (politics, country & society, history) |
| `federal-institutions.js`, `federal-life.js`, `federal-country.js`, `federal-history.js` | 335 more federal questions by topic. 142 of all federal questions have a `seen` link to a report or catalogue showing they were asked in a real test; the app marks these and offers a "Real test questions" mode |
| `federal-all.js` | Collects all federal files |
| `FEDERAL.md` | Rules for adding federal questions from real test reports |
| `cantons.js` | The facts table for all 26 cantons (capital, government, parliament, seats…). The app turns each row into 8 questions in every language. |
| `cantons/XX.js` | One file per canton (XX = canton code) with 73–85 hand-written questions, so every canton has at least 80 in total |
| `cantons/README.md` | Writing rules for new questions (format, languages, sources, what never to include) |
| `cantons/FACT-CHECK.md` | The checklist used to fact-check every question |
| `i18n.js` | All interface texts and the sentence templates for the generated canton questions |

All questions were fact-checked against their sources in November and December 2026.

**What to check, and when**
- **Every December:** the Federal Assembly elects the Federal Council. The app avoids naming office holders, so nothing breaks, but you could add questions about the new Federal President.
- **Before the 2027 National Council elections:** the seats per canton (`nr` in `cantons.js`) are recalculated from the population. Update them when the Federal Council publishes the new distribution.
- **When a canton changes its government or parliament size** (rare): update `gov` or `parl`.
- **Known upcoming changes:**
  - The Federal Assembly holds a Federal Council by-election on 9 December 2026. Check fi90 (party split of the seats) afterwards.
  - Appenzell Ausserrhoden's new constitution takes effect on 1 January 2027: from then on the government, not the voters, elects the Landammann. Update the AR questions that mention the 1995 constitution (ar55–ar57, ar75).
  - Aargau has proposed renaming offices (Landammann → Regierungspräsidium, Gemeindeammann → Gemeindepräsidium, Einwohnerrat → Gemeindeparlament). If voters approve it, update ag3, ag4, ag17, ag26 and the answers that mention the Landammann.
  - Numbers marked "Stand 2026" (communes, population) should be refreshed every year or two.

**Publishing an update**
1. Edit the files, then run `node scripts/check-questions.mjs` to catch missing translations or duplicate answers.
2. Raise the version:
   - Android: `versionCode` (+1) and `versionName` in `android/app/build.gradle`
   - iOS: *Version* and *Build* in Xcode → App target → General
3. Run `npm run sync`, build again, upload, and submit as in Steps 2 and 3.

## Project layout

| Path | What it is |
|---|---|
| `src/index.html`, `src/app.js` | Screens, styles and game logic |
| `src/questions.js` | Builds the question set for the chosen language and canton |
| `src/data/` | Questions, canton facts and translations |
| `src/fonts/` | Bundled fonts (SIL Open Font License) |
| `scripts/build.mjs` | Bundles `src/` into `www/` (run by `npm run build`) |
| `assets/` | Source icon and splash images. After changing them, run `npm run assets` |
| `ios/`, `android/` | Native projects. Open them with `npm run ios` / `npm run android` |
| `docs/privacy.html` | Privacy policy for GitHub Pages |
| `STORE-LISTING.md` | Texts and answers for the store forms |

## Costs at a glance

| Item | Cost |
|---|---|
| Google Play developer account | USD 25 once |
| Apple Developer Program | USD 99 per year |
| Mac, if you don't have one | Borrow / rent a cloud Mac / Codemagic free tier |
| Hosting the privacy policy (GitHub Pages) | Free |
| Store commission on the unlock | 15% (Google automatically; Apple after joining the Small Business Program) |
