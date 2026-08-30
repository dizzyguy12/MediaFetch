# Contributing to MediaFetch

Thanks for helping improve MediaFetch.

## Before opening a pull request

- Keep changes focused.
- Do not commit API keys, cookies, account tokens, private certificates, signing keys, browser profiles, or personal download history.
- Do not add functionality intended to bypass DRM or access controls.
- Keep MediaFetch's normal download flow compatible with the bundled yt-dlp and FFmpeg tools.
- Preserve third-party license notices when changing packaged dependencies.

## Development requirements

- Windows
- .NET 8 SDK
- Inno Setup 6 for installer builds
- PowerShell for release/test scripts

## Build

Use the build scripts included in the checked-out source tree.

Typical release preparation uses:

```powershell
.\prepare-tools.ps1
.\build-release.ps1
```

The exact available scripts may vary by branch. Prefer the repository's current build scripts over copied commands from older releases.

## Testing

Run the project tests before submitting a pull request.

At minimum:

```powershell
dotnet test
```

If your change affects downloading, formats, cancellation, tool updates, installation, or release packaging, also run the relevant integration/release scripts.

Some integration tests use real media services and can fail because a service changed independently of MediaFetch. Document that clearly rather than hiding a failing test.

## Code changes

When changing process execution or yt-dlp arguments:

- pass arguments safely
- avoid shell command construction when possible
- validate paths and filenames
- do not log secrets
- preserve cancellation behavior
- keep errors understandable to normal users

## Third-party dependencies

Do not silently replace bundled tools with binaries from unofficial sources.

When updating yt-dlp or FFmpeg:

- use a documented upstream source
- verify integrity
- update the bundled-version record
- update notices if licensing or source locations change
- test the actual packaged binaries

## Pull requests

A good pull request explains:

- what changed
- why it changed
- how it was tested
- any user-visible behavior change
- any new dependency or licensing impact
