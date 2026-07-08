# MAX Privacy Guard

**MAX Privacy Guard** is an early-stage, privacy-first browser extension for the web version of MAX (`web.max.ru`).

It is designed to reduce unnecessary client-side data exposure while users access MAX from a desktop browser.
The extension works locally in the browser and does not operate a remote server, analytics backend, or telemetry endpoint.

> Independent project. Not affiliated with, endorsed by, or sponsored by MAX, VK, or any related company.

## Why this project matters

MAX is becoming an increasingly important communication platform in Russia. It has been promoted as a national messenger, integrated with government and public-service scenarios, and required for pre-installation on devices sold in Russia. At the same time, public reporting and digital-rights commentary have raised privacy and surveillance concerns around state-backed messaging infrastructure.

This project does not claim to solve all of those problems. It focuses on a narrow, practical layer: giving users a transparent, local, open-source browser extension that blocks known third-party tracking endpoints and reduces some browser-level leakage when using the web version of MAX.

## What it does

Current version: **1.3.20**

- Blocks known third-party analytics/tracking endpoints used from `web.max.ru`, including:
  - `apptracer.ru`
  - Google Analytics / Google Tag Manager
  - DoubleClick
  - Facebook tracking pixel paths
  - Yandex Metrica
- Removes common tracking parameters from the current URL, such as `utm_*`, `gclid`, `fbclid`, and `yclid`.
- Blocks `navigator.sendBeacon` calls in the MAX web page context.
- Sanitizes WebRTC ICE server configuration exposed through the page.
- Stores only local extension logs in `chrome.storage.local`.
- Provides a simple popup with on/off control and a local event log.

## What it does **not** do

- It does **not** make MAX end-to-end encrypted.
- It does **not** decrypt messages or bypass access controls.
- It does **not** hide users from MAX servers.
- It does **not** prevent server-side logging by MAX or network operators.
- It does **not** guarantee anonymity.
- It does **not** send user data to the developer.

## Privacy-first design

The extension is intentionally simple:

- no remote code;
- no remote logging;
- no analytics;
- no user registration;
- no developer server;
- no collection of chat contents;
- no sale or sharing of user data.

See [`PRIVACY_POLICY.md`](PRIVACY_POLICY.md) and [`docs/PERMISSIONS_AND_PRIVACY_DESIGN.md`](docs/PERMISSIONS_AND_PRIVACY_DESIGN.md).

## Install for local development

Chrome / Chromium / Edge / Opera:

1. Download or clone this repository.
2. Open `chrome://extensions` or the equivalent browser extensions page.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the repository folder containing `manifest.json`.
6. Open `https://web.max.ru/` and click the extension icon.

## Repository status

This is an early-stage open-source project. It currently prioritizes transparency, privacy review, documentation, and reproducibility over broad distribution metrics.

Recommended next steps are listed in [`ROADMAP.md`](ROADMAP.md).

## Documentation

- [`PRIVACY_POLICY.md`](PRIVACY_POLICY.md)
- [`SECURITY.md`](SECURITY.md)
- [`CONTRIBUTING.md`](CONTRIBUTING.md)
- [`ROADMAP.md`](ROADMAP.md)
- [`docs/SOCIAL_IMPACT_AND_PRIVACY_CONTEXT.md`](docs/SOCIAL_IMPACT_AND_PRIVACY_CONTEXT.md)
- [`docs/PERMISSIONS_AND_PRIVACY_DESIGN.md`](docs/PERMISSIONS_AND_PRIVACY_DESIGN.md)
- [`docs/CLAUDE_OSS_APPLICATION_ANSWERS.md`](docs/CLAUDE_OSS_APPLICATION_ANSWERS.md)

## License

MIT License. See [`LICENSE`](LICENSE).
