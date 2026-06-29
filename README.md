# browser-ext-github-vscode

A lightweight browser extension that adds a **Clone in VS Code** button to GitHub repository pages.

Screenshot placeholder: add a store-ready screenshot after the first manual browser check.

## 🌐 Supported Browsers

- Chrome
- Firefox
- Edge
- Brave
- Other Chromium-based browsers that support Manifest V3 extensions

## ✨ Features

- Adds one **Clone in VS Code** button to GitHub repository pages.
- Opens VS Code with `vscode://vscode.git/clone?url=<encoded-repo-url>`.
- Uses no background script, popup, storage, analytics, or GitHub API access.
- Keeps Chrome and Firefox manifests separate while sharing the same content script.

## 🧪 Install Locally

Build the extension first:

```sh
npm ci
npm run build
```

### Chrome and Chromium Browsers

1. Open `chrome://extensions`.
2. Enable Developer Mode.
3. Click "Load unpacked".
4. Select `dist/chrome`.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click "Load Temporary Add-on".
3. Select `dist/firefox/manifest.json`.

## 🛠️ Commands

```sh
npm run dev
npm run build
npm run build:chrome
npm run build:firefox
npm run package:chrome
npm run package:firefox
npm run icons:generate
npm run lint
npm run typecheck
npm run test
npm run verify
```

Packaged extensions are written to:

- `packages/browser-ext-github-vscode-chrome.zip`
- `packages/browser-ext-github-vscode-firefox.zip`

## 🪝 Git Hooks

Enable the repository-managed pre-commit hook:

```sh
git config core.hooksPath .githooks
```

The hook runs linting, typechecking, tests, and the pre-commit version check.

## 🔒 Privacy

The extension does not collect analytics, send data to external servers, store browsing history, require account access, or modify repository data. It only reads the current GitHub page URL and DOM so it can add the VS Code button.

See [PRIVACY.md](PRIVACY.md) for the full policy.

## 🤝 Community Health

- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)
- [Support](SUPPORT.md)
- [What's New](WHATSNEW.md)
- [AI Declaration](AI_DECLARATION.md)

## 🧭 Versioning

This project uses semantic versioning.

- `MAJOR`: manual only.
- `MINOR`: best-effort bump for behavior or public extension functionality changes.
- `PATCH`: normal source changes.
- No version bump for documentation-only changes.

Versions must stay consistent between `package.json`, `manifests/chrome.json`, and `manifests/firefox.json`.

## 🗺️ Roadmap

### v0.1.0

- Add **Clone in VS Code** button to GitHub repo pages.
- Support Chrome.
- Support Firefox.
- Package both browsers.
- Add tests and CI.

### v0.2.0

- Add option to choose HTTPS, SSH, or other clone URL types.
- Add simple options page.

### v0.3.0

- Add helpers to copy clone URLs, copy `owner/repo`, and open in `vscode.dev`.

### v0.4.0

- Add optional editor support for VS Code, VSCodium, Cursor, and Windsurf.

### v0.5.0

- Add GitHub Enterprise support and configurable allowed hosts.
