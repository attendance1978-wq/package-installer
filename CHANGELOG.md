# Changelog

All notable changes to `package-installer` will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/).

---

## [1.0.0] - 2026-03-18

### Added
- 🎉 Initial release
- `install` command — install one or more npm packages with flags (`-D`, `-g`, `-E`)
- `install --interactive` / `-i` — interactive mode: search npm registry and pick packages via checkbox UI
- `search <query>` command — search npm registry and optionally install results
- `remove` command — remove packages; interactive removal picker when no args given
- `list` command — list all packages from `package.json` with `--prod` / `--dev` filters
- Colored terminal output via `chalk`
- Spinner feedback via `ora`
- Interactive prompts via `inquirer`
- npm registry integration (search + package info fetch)
- Post-install package info display (version, description, license)

---

## [Unreleased]

### Planned
- `update` command — update outdated packages interactively
- `audit` command — run `npm audit` with a pretty report
- `doctor` command — check Node/npm environment health
- Config file support (`.pkginstallrc`)
- Support for `yarn` and `pnpm` as alternate package managers
- `--dry-run` flag for install/remove