# App Store listing: Good Arrows

Copy each field into App Store Connect, on the app's version page (Distribution, then iOS App, then the version) and on App Information. Character counts are checked against Apple's limits.

## App Information

| Field | Value |
|---|---|
| Name (30) | `Good Arrows: Darts Games` (the Darts Scorer variant was already taken) |
| Subtitle (30) | `301, Cricket, Killer and more` |
| Primary category | Sports |
| Secondary category | Entertainment |
| Content rights | Does not contain, show or access third-party content |

## Version page

**Promotional text (170).** Can be changed at any time without a new version.

```
Twelve darts games, one to six players, and every score done for you. Golf, Cricket, Killer, Shanghai and more, with busts called and checkouts suggested.
```

**Keywords (100).** Commas, no spaces. Words already in the name and subtitle are left out, as Apple counts those anyway.

```
dart,score,counter,checkout,501,bullseye,oche,pub,golf,shanghai,halve,baseball,clock,game,party
```

**Description (4000)**

```
Good Arrows is the darts scorer for a night at the board. Tap what you hit and it does the maths: busts called, checkouts suggested, turns passed and every result kept.

TWELVE GAMES
• 301, 501 and 701, with optional double-out
• Count-Up
• Golf, over 9 or 18 holes, scored against par
• Cricket
• Killer
• Around the Clock
• Shanghai
• Halve-It
• Bob's 27
• Baseball
• Knockout
• Gotcha

UP TO SIX PLAYERS
Add everyone at the board. Good Arrows keeps the throwing order, lives, honours and who's armed, so nobody has to.

BUILT FOR THE OCHE
• Big keys you can hit with one thumb, dart still in hand
• Checkout routes for every finish from 170 down
• Undo for the dart you tapped wrong
• A colour-coded golf scorecard, editable after the fact
• Celebrations for the big moments, and a roast for the bad ones
• A running record of who actually wins

Every game explains its own rules before you start, so a new player can pick it up between throws.

FREE AND PRO
301, 501, 701 and Count-Up are free, with ads. Good Arrows Pro unlocks the other ten games and removes all ads, monthly, yearly or once for life.

Monthly and yearly plans renew automatically until cancelled. Cancel at least 24 hours before the renewal date in your App Store account settings.

Privacy policy: https://goodarrow.app/privacy
Terms of use: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

| Field | Value |
|---|---|
| Support URL | `https://goodarrow.app` |
| Marketing URL | `https://goodarrow.app` |
| Copyright | `2026 Ludis Mgmt Ltd` |
| Version | `1.0.0` |

## App Review Information

Sign-in required: **No**. Contact: Daniel Barnes, hello@lud.is, and a phone number.

**Notes:**

```
No account or sign-in is needed. 301, 501, 701 and Count-Up are free. The other ten games are unlocked by Good Arrows Pro: tap any game marked PRO in the lobby to see the paywall, which offers monthly and yearly auto-renewing subscriptions and a one-time lifetime purchase. Restore Purchases is on the paywall and in Settings. Settings also has Manage Purchase. All three in-app purchases are submitted with this version.
```

## Age rating

Answer **None** or **No** to every question, except **Advertising: Yes** (the free version shows AdMob ads; Apple rejected 1.0.2 automatically until this was set). The app has no user-generated content, no web browsing, no chat, no gambling and no real-money prizes.

## App Privacy

**Data used to track you:** No.

**Data collected:** declare one type.

| Type | Purpose | Linked to the user | Used for tracking |
|---|---|---|---|
| Purchases: Purchase History | App Functionality | No | No |

RevenueCat checks purchases using a random identifier, with no account, name or email. Player names, scores and settings stay on the device and are not collected. Before answering, check RevenueCat's own guide to the App Privacy questions, as Apple's form changes from time to time and that guide tracks it.

Privacy policy URL: `https://goodarrow.app/privacy`

## Screenshots

Six are ready in `resources/store/screenshots/`, in three sizes. Use the folder that matches the size App Store Connect asks for: `1206x2622` for "iPhone with Dynamic Island (medium display)", `1320x2868` for the large display, and `1179x2556` if the medium slot rejects 1206 x 2622. Upload them in order, 1 to 6. Apple scales them down for smaller iPhones.

They are rendered from the app itself by `npm run store-shots`, so re-run that after any design change.

## Product page header (optional)

`resources/store/header/` has the header in both sizes App Store Connect supports: 5244 x 2950 and 3840 x 1646. Upload it under the version page, Product Page Information, Header and Search Results. It has no text on purpose: Apple lays the app's name and the Get button over it and crops it by device, so the board sits right of centre and the lower left stays dark. Re-render with `npm run header`.

## Ads: what changes in the stores (free version shows AdMob ads)

**App Store Connect, App Privacy.** Add these data types, all collected by Google AdMob in the free version:
| Type | Purpose | Linked to the user | Used for tracking |
|---|---|---|---|
| Identifiers: Device ID | Third-Party Advertising | No | Yes |
| Usage Data: Advertising Data | Third-Party Advertising, Analytics | No | Yes |
| Usage Data: Product Interaction | Third-Party Advertising, Analytics | No | No |
| Location: Coarse Location | Third-Party Advertising | No | No |
| Diagnostics: Crash Data, Performance Data | App Functionality | No | No |

Answer Yes to "used to track you". The app shows Apple's tracking prompt (App Tracking Transparency).

**Play Console.** App content: set **Ads** to "Yes, my app contains ads". Data safety: add Device or other IDs (collected, shared with Google for advertising), App interactions, Diagnostics and Approximate location, all for Advertising or marketing and Analytics; data is encrypted in transit; users can request deletion through Google.

**Description.** The App Store and Play descriptions say "no ads" for the free games. Change the free line to: "301, 501, 701 and Count-Up are free, with ads. Good Arrows Pro unlocks the other ten games and removes all ads."
