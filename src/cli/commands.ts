import { Command } from 'commander';
import { memoService } from '../services/memoService';
import { logger } from '../utils/logger';
import { Memo } from '../types';
import chalk from 'chalk';
import figlet from 'figlet';

const formatDate = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString('zh-CN');
};

const printMemo = (memo: Memo) => {
  const status = memo.completed
    ? chalk.green('[✓]')
    : chalk.yellow('[ ]');
  const tags = memo.tags.length > 0
    ? chalk.gray(`[${memo.tags.join(', ')}]`)
    : '';
  console.log(`${status} ${chalk.bold(memo.title)} ${tags}`);
  console.log(`    ${memo.content}`);
  console.log(`    ${chalk.dim(`更新于: ${formatDate(memo.updatedAt)} | ID: ${memo.id}`)}`);
};

export const registerCommands = (program: Command): void => {
  program
    .command('list')
    .description('列出所有备忘录')
    .option('-t, --tag <tag>', '按标签过滤')
    .action((options) => {
      let memos = memoService.getAll();
      if (options.tag) {
        memos = memoService.getByTag(options.tag);
        logger.info(`显示标签 "${options.tag}" 的备忘录:`);
      } else {
        logger.info('所有备忘录:');
      }
      if (memos.length === 0) {
        logger.warn('暂无备忘录');
        return;
      }
      memos.forEach((memo) => {
        printMemo(memo);
        console.log();
      });
    });

  program
    .command('add')
    .description('添加新备忘录')
    .argument('<title>', '备忘录标题')
    .argument('[content]', '备忘录内容')
    .option('-t, --tags <tags>', '标签，用逗号分隔', '')
    .action((title, content = '', options) => {
      const tags = options.tags ? options.tags.split(',').map((t: string) => t.trim()) : [];
      const memo = memoService.create(title, content, tags);
      logger.success(`备忘录创建成功！`);
      printMemo(memo);
    });

  program
    .command('view')
    .description('查看备忘录详情')
    .argument('<id>', '备忘录ID')
    .action((id) => {
      const memo = memoService.getById(id);
      if (!memo) {
        logger.error(`未找到ID为 "${id}" 的备忘录`);
        return;
      }
      logger.info('备忘录详情:');
      printMemo(memo);
    });

  program
    .command('update')
    .description('更新备忘录')
    .argument('<id>', '备忘录ID')
    .option('-t, --title <title>', '新标题')
    .option('-c, --content <content>', '新内容')
    .option('--tags <tags>', '新标签，用逗号分隔')
    .action((id, options) => {
      const updates: Record<string, unknown> = {};
      if (options.title) updates.title = options.title;
      if (options.content) updates.content = options.content;
      if (options.tags) updates.tags = options.tags.split(',').map((t: string) => t.trim());

      if (Object.keys(updates).length === 0) {
        logger.warn('请提供至少一个更新字段');
        return;
      }

      const memo = memoService.update(id, updates as never);
      if (!memo) {
        logger.error(`未找到ID为 "${id}" 的备忘录`);
        return;
      }
      logger.success('备忘录更新成功！');
      printMemo(memo);
    });

  program
    .command('delete')
    .description('删除备忘录')
    .argument('<id>', '备忘录ID')
    .action((id) => {
      const success = memoService.delete(id);
      if (success) {
        logger.success(`备忘录删除成功！`);
      } else {
        logger.error(`未找到ID为 "${id}" 的备忘录`);
      }
    });

  program
    .command('toggle')
    .description('切换备忘录完成状态')
    .argument('<id>', '备忘录ID')
    .action((id) => {
      const memo = memoService.toggleComplete(id);
      if (!memo) {
        logger.error(`未找到ID为 "${id}" 的备忘录`);
        return;
      }
      const status = memo.completed ? '已完成' : '未完成';
      logger.success(`备忘录状态已切换为 ${status}！`);
      printMemo(memo);
    });

  program
    .command('search')
    .description('搜索备忘录')
    .argument('<query>', '搜索关键词')
    .action((query) => {
      const memos = memoService.search(query);
      if (memos.length === 0) {
        logger.warn(`未找到包含 "${query}" 的备忘录`);
        return;
      }
      logger.info(`搜索结果 (${memos.length} 条):`);
      memos.forEach((memo) => {
        printMemo(memo);
        console.log();
      });
    });

  program
    .command('stats')
    .description('查看统计信息')
    .action(() => {
      const stats = memoService.getStats();
      logger.info('备忘录统计:');
      console.log(`  总数: ${chalk.bold(stats.total)}`);
      console.log(`  已完成: ${chalk.green(stats.completed)}`);
      console.log(`  进行中: ${chalk.yellow(stats.active)}`);
    });

  program
    .command('tags')
    .description('列出所有标签')
    .action(() => {
      const memos = memoService.getAll();
      const tags = new Set<string>();
      memos.forEach((memo) => memo.tags.forEach((tag) => tags.add(tag)));
      if (tags.size === 0) {
        logger.warn('暂无标签');
        return;
      }
      logger.info('所有标签:');
      Array.from(tags).forEach((tag) => console.log(`  - ${tag}`));
    });
};

export const printBanner = (): void => {
  console.log(chalk.cyan(figlet.textSync('Memin', { font: 'Slant' })));
  console.log(chalk.gray('A simple memo application'));
  console.log();
};
