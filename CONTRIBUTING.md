# 🤝 Contributing

Thanks for helping improve `browser-ext-github-vscode`.

## 🎯 Project Scope

The v0.1 extension is intentionally small:

- Add a **Clone in VS Code** button to GitHub repository pages.
- Keep permissions minimal.
- Avoid background scripts, popups, options pages, and settings until they are needed.
- Support Chrome/Chromium and Firefox through separate manifests and shared content-script code.

Before adding a larger feature, open an issue so the behavior and browser impact can be discussed.

## 🛠️ Development

Install dependencies:

```sh
npm ci
```

Run the full local check:

```sh
npm run verify
```

Build browser outputs:

```sh
npm run build
```

Package release zips:

```sh
npm run package:chrome
npm run package:firefox
```

## 🪝 Git Hooks

Enable the repository-managed pre-commit hook:

```sh
git config core.hooksPath .githooks
```

The hook runs linting, typechecking, tests, and the version pre-commit check.

## 🧭 Versioning

Keep versions consistent between:

- `package.json`
- `manifests/chrome.json`
- `manifests/firefox.json`

Do not bump versions for docs-only changes.

## 📦 Pull Requests

Pull requests should include:

- A clear summary of the behavior change.
- Tests for parsing, URL generation, or DOM injection changes.
- Manual browser notes when changing extension behavior or manifests.

Do not include generated `dist/`, `packages/`, or `node_modules/` files.
