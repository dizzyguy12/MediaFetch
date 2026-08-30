# Security Policy

## Supported version

Security fixes are expected to target the latest public MediaFetch release.

| Version | Security updates |
| --- | --- |
| 1.x | Latest release only |

## Reporting a vulnerability

Please do **not** publish sensitive vulnerability details, credentials, tokens, cookies, or private user data in a public GitHub issue.

Preferred reporting method:

1. Use GitHub's **Report a vulnerability** / private security advisory feature for this repository when available.
2. Include the affected MediaFetch version.
3. Explain the impact and the steps required to reproduce the problem.
4. Include logs only after removing private URLs, tokens, cookies, usernames, and local file paths that you do not want to disclose.

If private vulnerability reporting is not enabled, open a normal issue containing only a request for a private reporting channel. Do not include exploit details in that issue.

## Scope

Useful security reports include problems involving:

- unsafe update or binary replacement behavior
- command argument injection
- unsafe filename/path handling
- unintended execution of downloaded content
- sensitive information written to logs
- cookie or credential exposure
- installer privilege or persistence issues
- signature/hash verification failures

## Downloaded content

MediaFetch downloads content requested by the user. A successful download does not mean the downloaded file is safe.

Treat unknown downloads as untrusted, especially executable files, scripts, archives, and documents from sources you do not trust.

## Release integrity

Official release assets should include SHA-256 hashes. Public production releases should be Authenticode signed when signing infrastructure is available.
