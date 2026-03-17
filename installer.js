import chalk from 'chalk';
import ora from 'ora';
import { execCommand } from './exec.js';
import { fetchPackageInfo } from './registry.js';

export async function doInstall(packages, options = {}) {
  console.log(chalk.cyan(`\n📦  Installing: ${chalk.bold(packages.join(', '))}\n`));

  const args = ['npm', 'install', ...packages];
  if (options.saveDev) args.push('--save-dev');
  if (options.global) args.push('--global');
  if (options.saveExact) args.push('--save-exact');

  const spinner = ora(chalk.gray(`Running: ${args.join(' ')}...`)).start();

  try {
    const { stdout } = await execCommand(args.join(' '));
    spinner.succeed(chalk.green(`✅  Successfully installed: ${packages.join(', ')}`));

    if (stdout) console.log(chalk.gray('\n' + stdout));

    for (const pkg of packages) {
      try {
        const info = await fetchPackageInfo(pkg);
        if (info) {
          console.log(
            `\n  ${chalk.bold(info.name)} ${chalk.green(`v${info.version}`)}\n` +
            `  ${chalk.gray(info.description || '')}\n` +
            `  ${chalk.cyan('License:')} ${info.license || 'N/A'}`
          );
        }
      } catch {
        // skip
      }
    }

    console.log(chalk.green('\n🎉  Done!\n'));
  } catch (err) {
    spinner.fail(chalk.red(`Failed to install: ${packages.join(', ')}`));
    console.error(chalk.red('\n' + err.message));
    process.exit(1);
  }
}
