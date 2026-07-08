# Security Policy

## Supported status

This is an early-stage browser extension. Security-sensitive changes should be reviewed carefully before release.

## Threat model summary

MAX Privacy Guard is designed to reduce client-side exposure in the browser. It does not claim to protect against all platform, server-side, account-level, device-level, or state-level risks.

The project focuses on:

- blocking known third-party tracking endpoints;
- reducing URL tracking parameters;
- avoiding remote logging and analytics;
- minimizing extension permissions;
- keeping processing local in the browser;
- documenting limitations honestly.

## Reporting security issues

Please do not publicly disclose a serious vulnerability before the maintainer has had a reasonable opportunity to review it.

For now, open a GitHub issue with a minimal non-sensitive reproduction, or contact the maintainer through GitHub.

Do not include private chat contents, access tokens, cookies, or other secrets in reports.

## Security limitations

The extension cannot guarantee anonymity, end-to-end encryption, or protection from server-side logging. It also cannot make unsafe usage of a messaging platform safe by itself.
