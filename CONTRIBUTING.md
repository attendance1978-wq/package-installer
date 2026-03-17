# Contributing to package-installer

Thanks for your interest in contributing! 🎉

---

## Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 8.0.0

### Setup

```bash
# Clone the repo
git clone https://github.com/your-username/package-installer.git
cd package-installer

# Install dependencies
npm install

# Link locally for testing
npm link

# Run the CLI
pkg-install --help
```

---

## Project Structure

```
package-installer/
├── src/
│   ├── cli.js                 # Entry point, command registration
│   ├── commands/
│   │   ├── install.js         # install command
│   │   ├── search.js          # search command
│   │   ├── remove.js          # remove command
│   │   └── list.js            # list command
│   └── utils/
│       ├── registry.js        # npm registry API calls
│       ├── exec.js            # shell command runner
│       ├── installer.js       # shared install logic
│       └── pkgjson.js         # package.json reader
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── package.json
```

---

## How to Contribute

### Reporting Bugs
- Open an issue with a clear title and description
- Include your Node.js and npm versions (`node -v`, `npm -v`)
- Paste the full error output

### Suggesting Features
- Open an issue with the label `enhancement`
- Describe the use case and expected behavior

### Submitting a Pull Request

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Make your changes
4. Test manually: `npm link && pkg-install --help`
5. Commit using conventional commits:
   - `feat: add update command`
   - `fix: handle missing package.json gracefully`
   - `docs: update README examples`
   - `chore: bump dependencies`
6. Push and open a PR against `main`

---

## Code Style

- ES Modules (`import`/`export`) only — no CommonJS
- Use `chalk` for all terminal color output
- Use `ora` for spinners on async operations
- Use `inquirer` for all interactive prompts
- Keep commands in `src/commands/`, shared logic in `src/utils/`

---

## Adding a New Command

1. Create `src/commands/yourcommand.js`
2. Export a main function: `export async function yourCommand(args, options) {}`
3. Import and register it in `src/cli.js`:

```js
import { yourCommand } from './commands/yourcommand.js';

program
  .command('yourcommand [args...]')
  .description('What it does')
  .action(yourCommand);
```

4. Document it in `README.md` and add an entry to `CHANGELOG.md` under `[Unreleased]`

---

## Release Process (maintainers)

```bash
# Bump version
npm version patch   # 1.0.0 → 1.0.1
npm version minor   # 1.0.0 → 1.1.0
npm version major   # 1.0.0 → 2.0.0

# Publish
npm publish --access public
```

Always update `CHANGELOG.md` before publishing a new version.