# Permissions and Privacy Design

This document explains why MAX Privacy Guard asks for each permission.

## `declarativeNetRequest`

Used to block known third-party analytics and tracking endpoints through Manifest V3 rules. This is the privacy-preserving Chrome extension API for request blocking because rules are handled by the browser engine rather than by remote code.

## `storage`

Used only for local settings and local event logs.

Stored data examples:

- extension enabled/disabled state;
- local log entries such as “UTM parameters removed” or “sendBeacon blocked”.

This data is not sent to the developer.

## `tabs`

Used by the popup to identify and reload the current tab when the user clicks “repair site”.

## `scripting`

Used to inject the bundled local file `injected.js` into supported MAX web pages. The extension does not load remote code.

## Host permissions

### `*://web.max.ru/*`

Required because the extension is designed specifically for the web version of MAX.

### Known tracker hosts

The extension includes host permissions for domains it blocks, such as AppTracer, Google Analytics, Google Tag Manager, DoubleClick, Facebook tracking paths, and Yandex Metrica.

These permissions are used to reduce third-party tracking exposure, not to read user content on those sites.

## Design commitments

- No remote server.
- No analytics.
- No remote logging.
- No sale or sharing of data.
- No remote code.
- No chat-content collection.
- Keep permissions as narrow as practical.
