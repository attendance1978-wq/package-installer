import chalk from 'chalk';
import ora from 'ora';
import inquirer from 'inquirer';
import { execCommand } from '../utils/exec.js';
import { readPackageJson } from '../utils/pkgjson.js';

export async function removePackages(packages, options) {
  if (packages.length === 0) {
    // Interactive: pick from installed packages
    await interactiveRemove(options);
    return;
  }

  await doRemove(packages, options);
}

async function interactiveRemove(options) {
  const pkg = await readPackageJson();
  if (!pkg) {
    console.log(chalk.red('No package.json found in current directory.'));
    return;
  }

  const deps = Object.keys(pkg.dependencies || {});
  const devDeps = Object.keys(pkg.devDependencies || {});
  const all = [
    ...deps.map((n) => ({ name: `${chalk.bold(n)} ${chalk.gray('(dep)')}`, value: n })),
    ...devDeps.map((n) => ({ name: `${chalk.bold(n)} ${chalk.gray('(devDep)')}`, value: n })),
  ];

  if (!all.length) {
    console.log(chalk.yellow('No packages found in package.json.'));
    return;
  }

  console.log(chalk.cyan('🗑️   Interactive Package Removal\n'));

  const { selected } = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'selected',
      message: 'Select packages to remove:',
      choices: all,
      validate: (v) => v.length > 0 || 'Please select at least one package',
    },
  ]);

  if (!selected.length) {
    console.log(chalk.yellow('Nothing selected.'));
    return;
  }

  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: `Remove ${chalk.bold(selected.join(', '))}?`,
      default: false,
    },
  ]);

  if (!confirm) {
    console.log(chalk.gray('Aborted.'));
    return;
  }

  await doRemove(selected, options);
}

async function doRemove(packages, options) {
  console.log(chalk.red(`\n🗑️   Removing: ${chalk.bold(packages.join(', '))}\n`));

  const args = ['npm', 'uninstall', ...packages];
  if (options.saveDev) args.push('--save-dev');
  if (options.global) args.push('--global');

  const spinner = ora(chalk.gray(`Running: ${args.join(' ')}...`)).start();

  try {
    const { stdout } = await execCommand(args.join(' '));
    spinner.succeed(chalk.green(`✅  Successfully removed: ${packages.join(', ')}`));
    if (stdout) console.log(chalk.gray('\n' + stdout));
    console.log(chalk.green('\n🎉  Done!\n'));
  } catch (err) {
    spinner.fail(chalk.red(`Failed to remove: ${packages.join(', ')}`));
    console.error(chalk.red('\n' + err.message));
    process.exit(1);
  }
}
