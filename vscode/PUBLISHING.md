# Publishing the VS Code extension

The extension goes to two registries: the Visual Studio Marketplace (VS Code) and Open VSX (Cursor, VSCodium, Windsurf, Gitpod). Both use the publisher id `rinnguyens` from `package.json`.

## Once

1. **Marketplace publisher.** Sign in at <https://marketplace.visualstudio.com/manage> with a Microsoft account and create a publisher with the id `rinnguyens` (display name `vnlogos` or your name). The id must match `publisher` in `package.json`; change one or the other if `rinnguyens` is taken.
2. **Azure DevOps token for vsce.** At <https://dev.azure.com>, User settings → Personal access tokens → New token: Organization **All accessible organizations**, Scopes **Custom defined → Marketplace → Manage**. Copy it.
3. **Log in vsce** (inside `vscode/`):
   ```bash
   npx vsce login rinnguyens      # paste the token
   ```
4. **Open VSX namespace.** Sign in at <https://open-vsx.org> with GitHub, sign the Eclipse publisher agreement in your profile, create an access token at <https://open-vsx.org/user-settings/tokens>, then:
   ```bash
   npx ovsx create-namespace rinnguyens -p <open-vsx-token>
   ```
   To get the verified badge, claim the namespace afterwards (an issue at <https://github.com/EclipseFdn/open-vsx.org/issues> with the namespace and the GitHub repository).

## Each release

From `vscode/`:

```bash
npm install
npm test                          # catalogue, id-at-cursor, snippets and cache tests
# bump "version" in package.json and add a CHANGELOG.md entry
npx vsce package                  # runs the production build, writes vnlogos-<version>.vsix
code --install-extension vnlogos-<version>.vsix   # try it: completion, hover, Insert Logo…
npx vsce publish                  # Marketplace (uses the vsce login)
npx ovsx publish vnlogos-<version>.vsix -p <open-vsx-token>   # Open VSX, same file
```

The `.vsix` is gitignored. The extension version is separate from the npm package's; the catalogue follows `vnlogos@0` on its own, so a new logo release needs no extension release.

Before the first publish, record a short GIF (completion in `<BankLogo bank="…">`, a hover, Insert Logo…) and put it in `README.md` with an absolute https URL where the comment says.
