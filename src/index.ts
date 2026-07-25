#!/usr/bin/env node

import { Command } from 'commander';
import { registerCommands, printBanner } from './cli/commands';

const program = new Command();

printBanner();

program
  .name('memin')
  .description('A simple memo application')
  .version('1.0.0');

registerCommands(program);

program.parse();
