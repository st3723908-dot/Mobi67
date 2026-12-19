# FORMA Studio — iOS build

This folder contains an isolated iOS packaging pipeline for the FORMA Android app's bundled web application. It does not modify the existing Roblox Studio files in the repository.

## Add the source APK

Upload the original `Forma Studio Beta.apk` into this folder:

`forma-studio-ios/input/Forma Studio Beta.apk`

Commit and push it. The GitHub Actions workflow will extract the bundled web app, wrap it with Capacitor for iOS, and build an **unsigned IPA**.

You can also start the workflow manually from **Actions → FORMA iOS Build → Run workflow** after the APK is present.

## Get the IPA

Open the successful workflow run and download the `FORMA-iOS-unsigned` artifact. It contains `FORMA-iOS-unsigned.ipa`.

The IPA is intentionally unsigned. Install/sign it with ESign using your own valid signing certificate and provisioning profile. This repository workflow does not contain or request Apple signing credentials.

## Important compatibility notes

- This is a port of the APK's bundled HTML/JavaScript application into a WKWebView-based iOS app; Android bytecode and Android-only APIs are not converted.
- The iOS bridge handles external URL opening, OAuth return routing, and file export/share. Android-only APK updater behavior is disabled on iOS; install future iOS builds from the GitHub Actions artifact.
- Roblox OAuth, Supabase services, and configured external connectors still depend on their remote service configuration and iOS network/browser behavior.
- The first build may fail if upstream npm/Xcode dependencies change. Review the workflow log rather than treating a queued run as a successful IPA build.
