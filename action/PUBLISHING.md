# Publishing the action to the GitHub Marketplace

`uses: RinNguyens/vnlogos/action@main` works today: GitHub runs actions from a subfolder of any public repository. The Marketplace is stricter. It only lists an action whose `action.yml` is at the root of its repository, and only from a repository with no workflow files (`.github/workflows/`). vnlogos has both a root of its own and CI workflows, so the listed action lives in a small repository of its own, copied from this folder.

## Once: the repository

1. Create a public repository, e.g. `RinNguyens/vnlogos-check`, with no workflows (no `.github/workflows/`). Its tests run here, in vnlogos's CI.
2. Copy into its root, from `action/`: `action.yml`, `run.mjs`, `report.mjs`, `README.md`, and a `LICENSE` (MIT, as here). Leave out `test/` and this file.
3. In the copied README, change `RinNguyens/vnlogos/action@main` to `RinNguyens/vnlogos-check@v1`, and the relative links (`../docs/usage.md#cli`, `PUBLISHING.md`) to full `https://github.com/RinNguyens/vnlogos/...` URLs. In `report.mjs`, set `HOME` to `https://github.com/RinNguyens/vnlogos-check`.
4. Check `action.yml` at the root: `name` must be unique on the Marketplace (`vnlogos check`; if it is taken, `vnlogos logo check`), `description` under 125 characters, and `branding` (`icon: image`, `color: red`) is already there.
5. Accept the Marketplace developer agreement if GitHub asks (once per account, with two-factor auth on).

## Each release

1. Copy the changed files over from `action/` and commit.
2. Tag the full version and move the major tag, which is what people use:

   ```sh
   git tag -a v1.0.0 -m "v1.0.0"
   git tag -fa v1 -m "v1"
   git push origin v1.0.0
   git push origin v1 --force
   ```

3. On GitHub, Releases → Draft a new release from `v1.0.0`, tick "Publish this Action to the GitHub Marketplace", pick the categories (Code quality, Utilities), and publish. Later releases of the same major only need the tag moved and a new release.

A change that breaks a workflow (an input renamed or removed, a different default) is a new major: `v2`, with `v1` left where it is.

## After the first listing

- In this repository's README and `action/README.md`, point people to `RinNguyens/vnlogos-check@v1` and keep `RinNguyens/vnlogos/action@main` as the unpinned way.
- Keep the `action/` folder here as the source; the other repository is only what the Marketplace reads.
