import chalk from 'chalk';
import { readPackageJson } from '../utils/pkgjson.js';

export async function listPackages(options) {
  const pkg = await readPackageJson();

  if (!pkg) {
    console.log(chalk.red('❌  No package.json found in current directory.'));
    return;
  }

  console.log(chalk.cyan(`📋  Packages in ${chalk.bold(pkg.name || 'project')} v${pkg.version || '?'}\n`));

  const showProd = !options.dev;
  const showDev = !options.prod;

  if (showProd) {
    const deps = pkg.dependencies || {};
    const keys = Object.keys(deps);
    if (keys.length) {
      console.log(chalk.bold.underline('Dependencies:\n'));
      keys.forEach((name) => {
        console.log(`  ${chalk.cyan('◆')} ${chalk.bold(name.padEnd(30))} ${chalk.green(deps[name])}`);
      });
      console.log('');
    } else {
      console.log(chalk.gray('  No dependencies.\n'));
    }
  }

  if (showDev) {
    const devDeps = pkg.devDependencies || {};
    const keys = Object.keys(devDeps);
    if (keys.length) {
      console.log(chalk.bold.underline('Dev Dependencies:\n'));
      keys.forEach((name) => {
        console.log(`  ${chalk.yellow('◇')} ${chalk.bold(name.padEnd(30))} ${chalk.gray(devDeps[name])}`);
      });
      console.log('');
    } else {
      console.log(chalk.gray('  No devDependencies.\n'));
    }
  }

  const total =
    Object.keys(pkg.dependencies || {}).length +
    Object.keys(pkg.devDependencies || {}).length;

  console.log(chalk.gray(`Total: ${total} package(s)\n`));
}
