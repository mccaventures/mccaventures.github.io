---
name: add-app
description: Add an MCCA Ventures app to this website, covering its product card and icon, its privacy policy section and its support section. Use when asked to add, list or announce a new app or game on the site, or to update those pages when an app is renamed, changes what data it uses, or is released.
---

# Add an app to the site

An app appears in three places, and they must agree:

| Place | File |
|---|---|
| Product card | `src/content/products/<slug>.md` and `public/assets/icons/<slug>.png` |
| Privacy policy | `src/pages/privacy.astro`, section `id="<slug>"` |
| Support | `src/pages/support.astro`, section `id="<slug>"` |

`<slug>` is the app's name in lowercase with hyphens, such as `snap-trivia`. Use the same one everywhere. App Store listings can link to `/support/#<slug>`, so don't change it after release.

### Apps that were here before this skill

Keep their ids, because other pages may link to them:

- Pinochle, Canasta and Cribbage share one privacy section, `card-games`. Split it only if the games start to differ. If a change affects one game, say which.
- We Live on an Island uses `island`.
- None of the four has a support section. Add one when you update or release the app.

## 1. Find out what the app does

Read the app's code if you can reach it: dependencies, `PrivacyInfo.xcprivacy`, `Info.plist`, entitlements, network calls and the settings screen. Otherwise ask the owner. **Never guess a privacy statement or copy one from another app without checking it.**

You need to know:

- **Status:** in development, or live with an App Store link.
- **Storage:** what is saved, where (device, device backup, iCloud), and how a player deletes it.
- **Ads:** which provider, whether personalized or non-personalized only, whether it asks to track (Apple's prompt), and where the consent choice can be changed.
- **Purchases:** what they are, and what they do.
- **Network:** every host the app contacts, who runs it, and what it receives.
- **Analytics and crash reports:** any third-party service.
- **Permissions and messages:** notifications, camera, location, and what a feedback email contains.
- **Audience:** the policy says apps are not directed to children under 13. If this app might be, stop and tell the owner.

## 2. Product card

Create `src/content/products/<slug>.md`:

```md
---
name: App Name
tagline: One short sentence that says what you do in the app.
status: in-development
icon: /assets/icons/<slug>.png
appStoreUrl: null
---
```

- Start the tagline with a verb and keep it to about ten words, like the others.
- The icon is a 384 × 384 PNG, square and without transparency. The page rounds the corners. Use the app's real icon; if there isn't one, draw one in the style of the others and tell the owner it is a stand-in.
- For a released app, use `status: live` and its App Store URL.

The Products page picks the file up by itself.

## 3. Privacy policy

In `src/pages/privacy.astro`:

1. Add `<h2 id="<slug>">App Name</h2>` and its list after the last app's section, before "How we use information". Cover each topic from step 1, including what the app does not do, if that is true. For Google ads, say only whether they may be personalized and whether the app asks to track, then link to `#advertising`. That section covers consent, limited ads and what Google does for every app, so don't repeat it. An app that uses another ad network needs its own wording.
2. If it is in development, say so and describe the release in the future tense, or describe the test version if people can already use it.
3. Read the **whole** policy against the new app and fix anything that is no longer true. Check these every time:
   - "Information we collect" and "How we use information", including any new host the app contacts
   - the "Third-party services" table: add new services and add the app to the rows it uses
   - "Advertising" and "Data sharing", especially if the app has personalized ads or tracking
   - "Data storage and retention", including data that providers keep
   - "Europe and the United Kingdom": each use of data needs a legal basis
   - "Children's privacy"
4. Don't change what the policy says about other apps.
5. Set "Last updated" to today.

## 4. Support

In `src/pages/support.astro`, add `<h2 id="<slug>">App Name</h2>` with an `<h3>` for each question. Three to five are enough. Good ones are how to report a problem, whether it works offline, how to restore purchases, and how to move or delete progress. Check each answer against the app. The contact details at the top already cover every app.

## 5. Check

```sh
npm ci
npm run build
```

Then run `npm run preview` in the background, because it keeps running, and stop it when you finish.

- Open `/products/`, `/privacy/#<slug>` and `/support/#<slug>` at phone width (390 px) and desktop width. Look for a missing icon, sideways scrolling and words run together beside links.
- Search for the app's old name if it was renamed: `grep -rn "Old Name" src`.

## 6. Hand over

Work on a branch. **Merging to `main` publishes the site**, so leave merging to the owner. In the pull request, list:

- anything you could not confirm
- parts of the policy that a lawyer should read
- what must change before the app is released, such as a stand-in icon or wording in the future tense

## When an app is released

1. Repeat step 1 against the released version. Plans change.
2. Set `status: live` and `appStoreUrl`, and replace a stand-in icon with the real one.
3. Rewrite its privacy section in the present tense, then repeat the whole-policy check in step 3 and update the date.
4. Check its support answers, or add its section if it has none.
5. Repeat steps 5 and 6.
