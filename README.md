# Samatic — the public legal pages

Served by GitHub Pages:

| Page | URL | Why it exists |
|------|-----|----------------|
| Privacy Policy | https://maxwellcommer-hub.github.io/samatic/privacy | **Required** by App Store Connect (Privacy Policy URL). |
| Terms of Use | https://maxwellcommer-hub.github.io/samatic/terms | Public copy of the in-app terms. |
| Support | https://maxwellcommer-hub.github.io/samatic/support | **Required** by App Store Connect (Support URL). |
| Landing | https://maxwellcommer-hub.github.io/samatic/ | Links the three. |

## Do not edit these files here

They are **generated**. The source of truth is `docs/site` in the Samatic app
repository, and `docs/publish-site.sh` overwrites everything in this repo from
it. Edit them there and run that script.

## Four surfaces have to agree

A change to any one of these is a change to all four:

1. `Sources/SamaticPhone/LeafletPrint.swift` — the leaflet inside the app
2. these pages
3. `Resources/PrivacyInfo.xcprivacy` — the privacy manifest
4. the App Store privacy nutrition labels ("Data Not Collected", Tracking: No)

Bump the effective date in all four together when the wording materially
changes.
