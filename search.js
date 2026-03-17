import chalk from 'chalk';
import ora from 'ora';
import inquirer from 'inquirer';
import { searchNpm, fetchPackageInfo } from '../utils/registry.js';
import { doInstall } from '../utils/installer.js';

export async function searchPackages(query, options) {
  const limit = parseInt(options.limit, 10) || 10;

  console.log(chalk.cyan(`🔍  Searching for "${chalk.bold(query)}"...\n`));

  const spinner = ora(chalk.gray('Fetching results from npm registry...')).start();

  let results;
  try {
    results = await searchNpm(query, limit);
    spinner.stop();
  } catch (err) {
    spinner.fail(chalk.red('Failed to reach npm registry'));
    console.error(chalk.red(err.message));
    return;
  }

  if (!results.length) {
    console.log(chalk.yellow('No packages found for that query.'));
    return;
  }

  // Display results table
  console.log(chalk.bold.underline(`\nTop ${results.length} results for "${query}":\n`));

  results.forEach((pkg, i) => {
    const num = chalk.gray(`${String(i + 1).padStart(2)}.`);
    const name = chalk.bold.cyan(pkg.name.padEnd(30));
    const version = chalk.green(`v${pkg.version}`.padEnd(10));
    const downloads = pkg.downloads
      ? chalk.gray(`↓ ${formatDownloads(pkg.downloads)}`.padEnd(12))
      : chalk.gray(''.padEnd(12));
    const desc = chalk.white(truncate(pkg.description || 'No description', 50));

    console.log(`  ${num} ${name} ${version} ${downloads} ${desc}`);
  });

  console.log('');

  // Ask if user wants to install any
  const { wantInstall } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'wantInstall',
      message: 'Would you like to install any of these packages?',
      default: false,
    },
  ]);

  if (!wantInstall) return;

  const choices = results.map((pkg, i) => ({
    name: `${chalk.bold(pkg.name)} ${chalk.gray(`v${pkg.version}`)} — ${truncate(pkg.description || '', 45)}`,
    value: pkg.name,
    short: pkg.name,
  }));

  const { selected } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selected',
      message: 'Select packages to install:',
      choices,
    },
  ]);

  if (!selected.length) {
    console.log(chalk.yellow('Nothing selected.'));
    return;
  }

  const { installType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'installType',
      message: 'Install as:',
      choices: [
        { name: 'Dependency', value: 'dep' },
        { name: 'Dev Dependency', value: 'dev' },
        { name: 'Global', value: 'global' },
      ],
    },
  ]);

  await doInstall(selected, {
    saveDev: installType === 'dev',
    global: installType === 'global',
  });
}

function truncate(str, len) {
  return str.length > len ? str.slice(0, len - 1) + '…' : str;
}

function formatDownloads(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
