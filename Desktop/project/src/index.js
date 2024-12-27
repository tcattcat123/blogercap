import { startBot, stopBot } from './bot.js';

// Обработка завершения процесса
process.on('SIGINT', () => {
  console.log('\nПолучен сигнал завершения...');
  stopBot();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nПолучен сигнал завершения...');
  stopBot();
  process.exit(0);
});

// Запуск бота
startBot();