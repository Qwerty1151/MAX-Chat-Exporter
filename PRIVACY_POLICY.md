# Privacy Policy for MAX Privacy Guard

Last updated: July 8, 2026

This Privacy Policy explains how the **MAX Privacy Guard** browser extension handles user data.

## 1. General principle

MAX Privacy Guard is designed to work locally in the user’s browser.

The extension does not operate a remote server, does not require user registration, and does not send browsing data, chat data, logs, identifiers, analytics, or personal data to the developer.

## 2. What data the extension can access

When the user opens supported MAX web pages, the browser may allow the extension to interact with the page and network requests needed for the extension’s privacy-protection functions.

Depending on the published version, this may include:

- the URL of the supported MAX web page;
- request destinations needed for declarative network blocking;
- local extension settings;
- local extension event logs;
- technical page APIs needed to reduce client-side leakage, such as `sendBeacon` and WebRTC configuration.

The extension is not designed to collect or transmit message contents.

## 3. What data the extension collects

MAX Privacy Guard does not collect user data on behalf of the developer.

The extension does not transmit chat contents, identifiers, analytics, browsing records, exported files, links, attachments, usage statistics, or personal data to the developer or to any third-party server.

All processing is performed locally in the user’s browser.

## 4. Local logs

The extension may keep a short local event log in `chrome.storage.local`, for example:

- a tracker request was blocked;
- URL tracking parameters were removed;
- `sendBeacon` was blocked;
- WebRTC configuration was sanitized;
- the user toggled the extension on or off.

These logs are stored only inside the user’s browser profile. They are not sent to the developer.

The user can clear the local logs from the extension popup or remove the extension from the browser.

## 5. Data sharing

MAX Privacy Guard does not sell, rent, transfer, disclose, or share user data with third parties.

The extension does not use advertising networks, analytics services, tracking pixels, remote logging, or external data-processing services.

## 6. Remote code

MAX Privacy Guard does not load or execute remote code.

The extension runs using the code included in the extension package distributed through the Chrome Web Store or another official distribution channel.

## 7. Permissions

The extension requests only permissions required for its current functionality.

Current permissions may include:

- `declarativeNetRequest` — to block known tracking endpoints through the browser’s Manifest V3 network rules;
- `storage` — to store local settings and local logs;
- `tabs` — to identify and reload the active tab when the user clicks “repair site”;
- `scripting` — to inject local protection code into supported MAX web pages;
- host access for `web.max.ru` and known tracking domains that the extension blocks.

See `docs/PERMISSIONS_AND_PRIVACY_DESIGN.md` for a permission-by-permission explanation.

## 8. User control

The user controls whether the extension is enabled.

The extension can be disabled from its popup or removed from the browser at any time.

## 9. Security limitations

MAX Privacy Guard is a client-side browser extension. It can reduce some client-side tracking and browser-level leakage, but it cannot control MAX server-side behavior, network-provider logging, account-level metadata, or the security design of the MAX platform itself.

Users should not treat this extension as a guarantee of anonymity or end-to-end encryption.

## 10. Children’s privacy

MAX Privacy Guard is not intended to knowingly collect data from children.

Because the extension does not send data to the developer, the developer does not knowingly collect personal information from children through the extension.

## 11. Changes to this policy

This Privacy Policy may be updated from time to time.

When the policy is updated, the “Last updated” date at the top of this page will be changed.

## 12. Contact

For privacy-related questions, please open a GitHub issue in the project repository.

## 13. Disclaimer

MAX Privacy Guard is an independent tool.

It is not an official MAX product and is not affiliated with, endorsed by, or sponsored by MAX, VK, or any related company.
