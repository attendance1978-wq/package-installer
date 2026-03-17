#!/usr/bin/env node

import { program } from 'commander';
import { installPackages } from './commands/install.js';
import { searchPackages } from './commands/search.js';
import { removePackages } from './commands/remove.js';
import { listPackages } from './commands/list.js';
import chalk from 'chalk';

const banner = `
${chalk.cyan('╔═══════════════════════════════════╗')}
${chalk.cyan('║')}   ${chalk.bold.white('📦  Package Installer CLI')}         ${chalk.cyan('║')}
${chalk.cyan('║')}   ${chalk.gray('Smart npm package management')}      ${chalk.cyan('║')}
${chalk.cyan('╚═══════════════════════════════════╝')}
`;

program
  .name('pkg-install')
  .description('A smart CLI tool to install, search, and manage npm packages')
  .version('1.0.0')
  .hook('preAction', () => {
    console.log(banner);
  });

// Install command
program
  .command('install [packages...]')
  .alias('i')
  .description('Install one or more npm packages')
  .option('-D, --save-dev', 'Install as devDependency')
  .option('-g, --global', 'Install globally')
  .option('-E, --save-exact', 'Save exact version')
  .option('-i, --interactive', 'Interactive mode: search and pick packages')
  .action(installPackages);

// Search command
program
  .command('search <query>')
  .alias('s')
  .description('Search for npm packages')
  .option('-l, --limit <number>', 'Number of results to show', '10')
  .action(searchPackages);

// Remove command
program
  .command('remove [packages...]')
  .alias('rm')
  .description('Remove installed packages')
  .option('-D, --save-dev', 'Remove from devDependencies')
  .option('-g, --global', 'Remove global package')
  .action(removePackages);

// List command
program
  .command('list')
  .alias('ls')
  .description('List installed packages from package.json')
  .option('--dev', 'Show only devDependencies')
  .option('--prod', 'Show only dependencies')
  .action(listPackages);

program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  console.log(banner);
  program.outputHelp();
}
