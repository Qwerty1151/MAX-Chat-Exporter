# Threat Model

## In scope

MAX Privacy Guard is intended to reduce client-side exposure in the browser:

- third-party tracker requests;
- URL tracking parameters;
- `sendBeacon` telemetry calls;
- some WebRTC configuration leakage;
- unnecessary extension-side data collection.

## Out of scope

The extension cannot protect against:

- MAX server-side logging;
- platform operator access to account metadata;
- network-provider logging;
- device compromise;
- malware;
- browser compromise;
- legal compulsion;
- absence of end-to-end encryption in the underlying platform;
- user behavior that shares sensitive information voluntarily.

## Design principle

Be useful without overclaiming.

The extension should give users a measurable local privacy improvement, but documentation must not suggest that it makes MAX anonymous or fully secure.
