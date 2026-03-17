import chalk from 'chalk';
import ora from 'ora';
import inquirer from 'inquirer';
import { execCommand } from '../utils/exec.js';
import { fetchPackageInfo } from '../utils/registry.js';
import { searchNpm } from '../utils/registry.js';

export async function installPackages(packages, options) {
  // Interactive mode: no packages specified or --interactive flag
  if (packages.length === 0 || options.interactive) {
    await interactiveInstall(options);
    return;
  }

  await doInstall(packages, options);
}

async function interactiveInstall(options) {
  console.log(chalk.cyan('🔍  Interactive Package Installer\n'));

  const { query } = await inquirer.prompt([
    {
      type: 'input',
      name: 'query',
      message: 'Search for a package:',
      validate: (v) => v.trim().length > 0 || 'Please enter a search term',
    },
  ]);

  const spinner = ora(chalk.gray(`Searching npm registry for "${query}"...`)).start();

  let results;
  try {
    results = await searchNpm(query, 10);
    spinner.stop();
  } catch (err) {
    spinner.fail(chalk.red('Failed to search registry'));
    console.error(chalk.red(err.message));
    return;
  }

  if (!results.length) {
    console.log(chalk.yellow('\nNo packages found.'));
    return;
  }

  console.log('');

  const choices = results.map((pkg) => ({
    name: `${chalk.bold(pkg.name)} ${chalk.gray(`v${pkg.version}`)} — ${chalk.white(pkg.description || 'No description')}`,
    value: pkg.name,
    short: pkg.name,
  }));

  const { selected } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selected',
      message: 'Select packages to install (space to select):',
      choices,
      validate: (v) => v.length > 0 || 'Please select at least one package',
    },
  ]);

  if (!selected.length) {
    console.log(chalk.yellow('No packages selected.'));
    return;
  }

  const { installType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'installType',
      message: 'Install as:',
      choices: [
        { name: 'Dependency (--save)', value: 'dep' },
        { name: 'Dev Dependency (--save-dev)', value: 'dev' },
        { name: 'Global (--global)', value: 'global' },
      ],
    },
  ]);

  const installOptions = {
    ...options,
    saveDev: installType === 'dev',
    global: installType === 'global',
  };

  await doInstall(selected, installOptions);
}

async function doInstall(packages, options) {
  // Show package info before installing
  console.log(chalk.cyan(`\n📦  Installing: ${chalk.bold(packages.join(', '))}\n`));

  // Build npm command
  const args = ['npm', 'install', ...packages];
  if (options.saveDev) args.push('--save-dev');
  if (options.global) args.push('--global');
  if (options.saveExact) args.push('--save-exact');

  const spinner = ora(chalk.gray(`Running: ${args.join(' ')}...`)).start();

  try {
    const { stdout, stderr } = await execCommand(args.join(' '));
    spinner.succeed(chalk.green(`✅  Successfully installed: ${packages.join(', ')}`));

    if (stdout) {
      console.log(chalk.gray('\n' + stdout));
    }

    // Show installed package info
    for (const pkg of packages) {
      try {
        const info = await fetchPackageInfo(pkg);
        if (info) {
          console.log(
            `\n  ${chalk.bold(info.name)} ${chalk.green(`v${info.version}`)}\n` +
            `  ${chalk.gray(info.description || '')}\n` +
            `  ${chalk.cyan('Homepage:')} ${chalk.underline(info.homepage || info.repository || 'N/A')}`
          );
        }
      } catch {
        // silently skip info fetch errors
      }
    }

    console.log(chalk.green('\n🎉  Done!\n'));
  } catch (err) {
    spinner.fail(chalk.red(`Failed to install: ${packages.join(', ')}`));
    console.error(chalk.red('\n' + err.message));
    process.exit(1);
  }
}
