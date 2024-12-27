import fetch from 'node-fetch';
import { MISTRAL_API_KEY, MISTRAL_API_URL } from './config.js';
import { logInfo, logError } from './logger.js';
import { spamPatterns } from './spam-patterns.js';

function containsSpamPattern(text) {
  const lowerText = text.toLowerCase();
  return spamPatterns.keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
}

export async function checkMessageWithMistral(text) {
  // Сначала проверяем текст на наличие спам-паттернов
  if (containsSpamPattern(text)) {
    logInfo('Обнаружен спам-паттерн в тексте');
    return true;
  }

  try {
    logInfo('\n=== ЗАПРОС К MISTRAL ===');
    logInfo(`Проверяемый текст: ${text}`);

    const response = await fetch(MISTRAL_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MISTRAL_API_KEY}`
      },
      body: JSON.stringify({
        model: "mistral-tiny",
        messages: [
          {
            role: "system",
            content: `Ты строгий модератор чата. Твоя задача - определять спам сообщения.

СПАМОМ СЧИТАЕТСЯ:
1. Любые предложения работы или заработка
2. Поиск людей для работы/заработка
3. Просьбы написать в личные сообщения (ЛС, личка, директ)
4. Рекламные объявления
5. Массовые рассылки
6. Подозрительные ссылки
7. Любые сообщения с текстом "ищу людей"
8. Предложения удалённой работы
9. Сообщения о наборе людей
10. Предложения дополнительного заработка

Ответь строго одним словом: 'да' если это спам, 'нет' если не спам.`
          },
          {
            role: "user",
            content: text
          }
        ]
      })
    });

    const data = await response.json();
    const answer = data.choices[0].message.content.trim().toLowerCase();
    
    logInfo(`Ответ Mistral: ${answer}`);
    logInfo('=====================\n');
    
    return answer === 'да';
  } catch (error) {
    logError('Ошибка при проверке спама:', error);
    return false;
  }
}