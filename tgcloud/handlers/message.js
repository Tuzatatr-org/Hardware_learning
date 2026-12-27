// Bot faqat eshik: a'zoni taniydi va ilovani ochadigan tugmani yuboradi.
import { api } from 'sdk';
import { APP_URL } from '../lib/config.js';
import { join } from '../lib/members.js';

const button = { text: 'O‘rganishni boshlash', web_app: { url: APP_URL } };

export default async function (message) {
  if (message.chat.type !== 'private' || !message.from) return;
  const [command, code] = (message.text || '').trim().split(/\s+/);
  const member = await join(message.from, command === '/start' ? code : undefined);

  if (!member) {
    await api.sendMessage({
      chat_id: message.chat.id,
      text: 'Bu yopiq jamoa ilovasi. Kirish uchun jamoa rahbaridan taklif havolasini so‘rang.',
    });
    return;
  }

  await api.setChatMenuButton({
    chat_id: message.chat.id,
    menu_button: { type: 'web_app', text: 'O‘rgan', web_app: { url: APP_URL } },
  });
  await api.sendMessage({
    chat_id: message.chat.id,
    text: `Salom, ${message.from.first_name}! Har kuni 5 daqiqa: bitta savol, bitta tajriba, bitta test.`,
    reply_markup: { inline_keyboard: [[button]] },
  });
}
