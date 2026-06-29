# Privacy Policy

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
