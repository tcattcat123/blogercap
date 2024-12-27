  bot = new TelegramBot(TELEGRAM_TOKEN, {
    polling: {
      params: {
        timeout: 30
      }
    }
  });
>>>>>>> 7999999999999999999999999999999999999999
  logInfo('\n=== Бот успешно запущен ===\n');
  return bot;
}
import TelegramBot from 'node-telegram-bot-api';
import { TELEGRAM_TOKEN } from './config.js';
import { checkMessageWithMistral } from './mistral.js';
import { logMessage, logError, logInfo } from './logger.js';

let bot = null;

export function startBot() {
  if (bot) {
    logInfo('Бот уже запущен');
    return bot;
  }

  logInfo('Запуск бота...');

  bot = new TelegramBot(TELEGRAM_TOKEN, {
    polling: {
      params: {
        timeout: 30
      }
    }
  });

  bot.on('polling_error', (error) => {
    if (error.code === 'ECONNRESET' || error.code === 'ETIMEDOUT') {
      logInfo('Переподключение к Telegram...');
      return;
    }
    
    if (error.response?.body?.error_code === 409) {
      logError('Обнаружен другой экземпляр бота. Остановка текущего экземпляра.');
      process.exit(1);
    }
    
    logError('Ошибка polling:', error);
  });

  bot.on('ready', async () => {
    try {
      bot.botInfo = await bot.getMe();
      logInfo('Бот готов, bot.botInfo получен');
    } catch (error) {
      logError('Ошибка при получении информации о боте:', error);
    }
  });

  // Мониторинг всех типов сообщений
  bot.on('message', async (msg) => {
    try {
      logMessage(msg);

      // Проверяем текстовые сообщения
      if (!msg.text) {
        logInfo('Пропуск: сообщение не содержит текст');
        return;
      }

      const chatId = msg.chat.id;
      const messageId = msg.message_id;

      // Проверяем, является ли бот администратором в группе или канале
      if (msg.chat.type === 'group' || msg.chat.type === 'supergroup' || msg.chat.type === 'channel') {
        if (!bot.botInfo) {
          logError('bot.botInfo не определен');
          return;
        }
        const chatMember = await bot.getChatMember(chatId, bot.botInfo.id);
        if (chatMember.status !== 'administrator' && chatMember.status !== 'creator') {
          logInfo('Бот не является администратором в группе или канале, пропуск сообщения');
          return;
        }
      }

      logInfo('Проверка на спам...');
      const isSpam = await checkMessageWithMistral(msg.text);
      logInfo(`Результат проверки: ${isSpam ? 'СПАМ' : 'НЕ СПАМ'}`);
      
      if (isSpam) {
        logInfo('Удаление спам сообщения...');
        await bot.deleteMessage(chatId, messageId);
        await bot.sendMessage(
          chatId, 
          'Сообщение было удалено, так как оно определено как спам.'
        );
        logInfo('Спам сообщение удалено');
      }
    } catch (error) {
      logError('Ошибка при обработке сообщения:', error);
    }
  });

  logInfo('\n=== Бот успешно запущен ===\n');
  return bot;
}

export function stopBot() {
  if (bot) {
    bot.stopPolling();
    bot = null;
    logInfo('Бот остановлен');
  }
}
