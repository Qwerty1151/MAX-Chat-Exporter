# Contributing

Thank you for considering a contribution.

This project is privacy-sensitive. Please keep changes small, reviewable, and easy to audit.

## Good first contributions

- Improve README and setup instructions.
- Document browser permissions.
- Add test cases for URL cleanup rules.
- Add tests or examples for blocked tracker domains.
- Improve release checklist.
- Review code for unnecessary permissions or remote calls.

## Contribution rules

- Do not add analytics, telemetry, remote logging, tracking pixels, or remote code.
- Do not add permissions without documenting why they are needed.
- Do not collect or transmit chat contents.
- Do not add dependencies unless the benefit is clear and privacy-safe.
- Keep user-facing claims accurate. Do not claim anonymity or end-to-end encryption.

## Development workflow

1. Create a branch.
2. Make a small change.
3. Validate JSON files.
4. Load the extension locally as unpacked.
5. Test on `https://web.max.ru/` without using sensitive real chats when possible.
6. Update documentation if permissions or behavior changed.
