# 🔐 Security Policy

## ✅ Supported Versions

Security fixes are handled for the current release line.

| Version | Supported |
| ------- | --------- |
| 0.1.x   | Yes       |

## 🚨 Reporting a Vulnerability

Please do not open a public issue for a suspected vulnerability.

Report security concerns privately to the repository owner through GitHub. Include:

- A description of the issue.
- Steps to reproduce it.
- Affected browser and extension version.
- Any relevant page URL shape or manifest behavior.

## 🧱 Security Model

The extension is content-script-only in v0.1.0.

It should not:

- request broad host access
- collect analytics
- call external services
- store browsing history
- request GitHub account access
- modify repository data

Changes that expand permissions, add background scripts, or introduce network calls should be treated as security-sensitive and reviewed carefully.
