# Publishing the VS Code extension

The extension goes to two registries: the Visual Studio Marketplace (VS Code) and Open VSX (Cursor, VSCodium, Windsurf, Gitpod). Both use the publisher id `rinnguyens` from `package.json`.

## Once

1. **Marketplace publisher.** Sign in at <https://marketplace.visualstudio.com/manage> with a Microsoft account and create a publisher with the id `rinnguyens` (display name `vnlogos` or your name). The id must match `publisher` in `package.json`; change one or the other if `rinnguyens` is taken.
2. **Open VSX namespace.** Sign in at <https://open-vsx.org> with GitHub, sign the Eclipse publisher agreement in your profile, create an access token at <https://open-vsx.org/user-settings/tokens>, then:
   ```bash
   npx ovsx create-namespace rinnguyens -p <open-vsx-token>
   ```
   To get the verified badge, claim the namespace afterwards (an issue at <https://github.com/EclipseFdn/open-vsx.org/issues> with the namespace and the GitHub repository).

No Azure DevOps token is needed: the Marketplace takes the `.vsix` by hand, and Microsoft retires the tokens `vsce login` used (global personal access tokens) on 27 January 2027. To publish from GitHub Actions later, set up Trusted Publishing and use `vsce publish --oidc` ([docs](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)).

The pictures in `README.md` are `.github/readme/vscode-*.png` on `main`, so merge them before publishing.

## Each release

From `vscode/`:

```bash
npm install
npm test                          # catalogue, id-at-cursor, snippets and cache tests
# bump "version" in package.json and add a CHANGELOG.md entry (not for the first release, 0.1.0)
npx vsce package                  # runs the production build, writes vnlogos-<version>.vsix
code --install-extension vnlogos-<version>.vsix   # try it: completion, hover, Insert Logo…
```

- **Marketplace:** <https://marketplace.visualstudio.com/manage/publishers/rinnguyens> → New extension → Visual Studio Code → drop the `.vsix`. For later versions: the ⋯ menu beside the extension → Update.
- **Open VSX**, the same file:
  ```bash
  npx ovsx publish vnlogos-<version>.vsix -p <open-vsx-token>
  ```

The `.vsix` is gitignored. The extension version is separate from the npm package's; the catalogue follows `vnlogos@0` on its own, so a new logo release needs no extension release.
