# Epicollect5 camera preview fork

This is Epicollect5's downstream fork of [Cap-go's capacitor-camera-preview](https://github.com/Cap-go/capacitor-camera-preview).

For installation, configuration, API reference, examples, and general platform behavior, see the [upstream README](https://github.com/Cap-go/capacitor-camera-preview/blob/main/README.md).

## Fork changes

Based on upstream 9.0.1.

- **Android start positioning:** calculates the WebView top inset relative to its parent container, avoiding a doubled status-bar or cutout offset when the app window already starts below the screen top.
- **Android start bounds:** translates returned preview bounds using the same parent-relative inset.
- **Git installs:** includes built `dist/` files so the package entry point resolves when lifecycle scripts are disabled.
- The upstream Android `setPreviewSize()` coordinate limitation remains unchanged.

Fork package version: `9.0.1-ec5.2`.
