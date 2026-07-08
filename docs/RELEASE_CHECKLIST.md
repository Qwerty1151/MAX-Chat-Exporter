# Release Checklist

Before publishing a release:

1. Validate `manifest.json`.
2. Validate `rules_1.json`.
3. Load the extension unpacked in a Chromium-based browser.
4. Test on `https://web.max.ru/`.
5. Confirm the popup opens.
6. Confirm local logs work.
7. Confirm the on/off toggle works after page reload.
8. Confirm no remote analytics or logging was added.
9. Review permissions in `manifest.json`.
10. Update `PRIVACY_POLICY.md` if behavior or permissions changed.
11. Create a release zip without `.git`, local logs, private keys, or screenshots containing personal data.
