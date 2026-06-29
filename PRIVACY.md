# 🔒 Privacy Policy

Effective date: 2026-06-29

`browser-ext-github-vscode` is designed to be local, minimal, and content-script-only.

The extension does not:

- collect analytics
- send data to external servers
- store browsing history
- require GitHub account access
- read private repository contents beyond the page already loaded in the browser
- modify repository data

The extension only reads the current GitHub page URL and DOM so it can detect repository pages and add a **Clone in VS Code** button.

Clicking the button opens a local `vscode://` protocol URL. Browser and operating system handling of that protocol is outside the extension.

## 🔐 Permissions

The extension requests access only to GitHub pages so the content script can run on repository pages. It does not request clipboard, storage, account, or broad browsing permissions.

## 📤 Data Sharing

No data is sold, shared, transferred, or processed by an external service controlled by this extension.

## 📬 Contact

Open a GitHub issue for privacy questions that can be discussed publicly. Do not include private repository URLs, secrets, access tokens, or account data in public issues.
