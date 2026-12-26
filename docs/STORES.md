# Publishing Mynah

Store rules change. Check each form as you fill it in; the answers below match how the app works today.

## Before either store

1. **Name.** Search both stores and a trademark register for "Mynah". To change it: `capacitor.config.json`, `index.html`, `public/manifest.webmanifest`, `src/main.jsx`, `android/app/src/main/res/values/strings.xml`, `ios/App/App/Info.plist`.
2. **App ID.** `com.mynahaac.app` can never change after the first upload. If you own a domain, use it reversed. Change it in `capacitor.config.json`, `android/app/build.gradle` (twice), `strings.xml`, the `MainActivity.java` package and folder, and in Xcode under Signing.
3. **Privacy policy.** Put your name and support email in `public/privacy.html`, host the web version (`dist` folder) on any HTTPS host, and use `https://your-site/privacy.html`.
4. **Real use.** Try it on a real phone and tablet with a speech therapist and a few families first. Check the voice, the recording, the camera, and with silent mode on.

## Google Play

Needs a Play Console account (one-time fee). New personal accounts must first run a closed test, at the time of writing 12 testers for 14 days.

Create your upload key once, and keep it and its password safe:

```bash
keytool -genkeypair -v -keystore android/upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Create `android/keystore.properties` (never commit it):

```
storeFile=upload.jks
storePassword=...
keyAlias=upload
keyPassword=...
```

Build the file to upload, `android/app/build/outputs/bundle/release/app-release.aab`:

```bash
npm run sync && cd android && ./gradlew bundleRelease
```

For each update raise `versionCode` and `versionName` in `android/app/build.gradle`.

| Form | Answer |
|---|---|
| Category | Education |
| Target age | Choose the child groups you support. This brings in the Families policy, which the app is designed for: no adverts, no tracking, grown-up gate |
| Adverts / in-app purchases | None |
| Data safety | No data collected, no data shared (all processing is on the device) |
| Permissions | Microphone: record a word. Camera: photo for a word. Internet: needed by the app's web view; the app makes no requests of its own |
| Health features | It is a communication and learning aid. Do not claim it treats or diagnoses anything |
| Pictures | `store/play-icon-512.png`, `store/feature-graphic-1024x500.png`, `store/screenshots/` |

## Apple App Store

Needs a Mac with a current Xcode (or a hosted Mac build service) and an Apple Developer Program membership (yearly fee).

```bash
npm install && npm run sync && npx cap open ios
```

1. In Xcode choose the App target, then Signing & Capabilities, then your team.
2. Run it on a real iPhone and iPad.
3. Product, Archive, Distribute App. Test with TestFlight, then submit.

| Form | Answer |
|---|---|
| Category | Education. "Made for Kids" is optional and cannot be undone after approval; the app has no outside links, adverts or purchases |
| App Privacy | Data Not Collected |
| Encryption | Already answered in `Info.plist` (none beyond the system's) |
| Review note | "Grown-ups opens after answering a multiplication question. The microphone and camera are used only from record and photo buttons. No account needed." |

## Listing text

**Name:** Mynah: Talking Pictures

**Short description (80):** Tap pictures to talk, learn words and practise sounds. Offline and private.

**Full description:**

Mynah gives children who speak little or not at all a way to say what they want, feel and think.

TALK. Tap pictures to build a sentence and Mynah says it aloud. Main words always stay in the same place, so little hands learn where to reach.

LEARN. Animated pictures act out each word. Listen and find, match, make sentences, and practise speech sounds with a moving mouth. There are no buzzers and no failing.

PLAN. First and Then, a picture day plan and a timer children can see.

FOR FAMILIES, THERAPISTS AND TEACHERS. Add your own photos and voice. Tally goals. Set longer touch, fewer choices, calmer movement or high contrast. Give each child their own profile.

PRIVATE. No adverts, accounts or tracking. Works without internet. Everything stays on your device.

Mynah supports communication and does not replace advice from a speech and language therapist.
