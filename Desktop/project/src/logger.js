import { colors } from './utils/console.js';

export function logMessage(msg) {
  const time = new Date().toLocaleTimeString();
  
  console.log('\n=== НОВОЕ СООБЩЕНИЕ ===');
  console.log(`${colors.blue}[${time}]${colors.reset}`);
  console.log(`${colors.bright}Чат:${colors.reset} ${msg.chat.title || msg.chat.id}`);
  console.log(`${colors.bright}От:${colors.reset} ${msg.from.username || msg.from.first_name}`);
  console.log(`${colors.bright}Текст:${colors.reset} ${msg.text}`);
  console.log('=====================\n');
}

export function logError(message, error) {
  const time = new Date().toLocaleTimeString();
  
  console.error(`\n${colors.red}=== ОШИБКА ===${colors.reset}`);
  console.error(`${colors.blue}[${time}]${colors.reset}`);
  console.error(`${colors.red}${message}${colors.reset}`);
  console.error(error?.message || error);
  console.error(`${colors.red}==============${colors.reset}\n`);
}

export function logInfo(message) {
  const time = new Date().toLocaleTimeString();
  console.log(`${colors.blue}[${time}]${colors.reset} ${message}`);
}