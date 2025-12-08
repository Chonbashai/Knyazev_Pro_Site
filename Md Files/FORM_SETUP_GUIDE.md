# Инструкция по настройке отправки форм

## Текущее состояние

Обе формы (обратной связи и мини-бриф) настроены и готовы к отправке данных. Обработчики находятся в файле `assets/main.js` в функции `sendToCRM()`.

## Варианты настройки отправки

### Вариант 1: Отправка на Email через EmailJS (Рекомендуется для начала)

**EmailJS** — бесплатный сервис для отправки писем с фронтенда без бэкенда.

#### Шаги настройки:

1. **Зарегистрируйтесь на EmailJS:**
   - Перейдите на https://www.emailjs.com/
   - Создайте бесплатный аккаунт

2. **Настройте Email Service:**
   - В панели EmailJS: Email Services → Add New Service
   - Выберите Gmail/Outlook или другой провайдер
   - Следуйте инструкциям для подключения

3. **Создайте Email Template:**
   - Templates → Create New Template
   - Используйте переменные: `{{name}}`, `{{email}}`, `{{phone}}`, `{{message}}`, `{{goal}}`, `{{timeline}}`, `{{budget}}`, `{{company}}`, `{{formType}}`
   - Пример шаблона:
   ```
   Новое сообщение с сайта Князев ПРО
   
   Тип формы: {{formType}}
   Имя: {{name}}
   Email: {{email}}
   Телефон: {{phone}}
   Компания: {{company}}
   Цель видео: {{goal}}
   Сроки: {{timeline}}
   Бюджет: {{budget}}
   Сообщение: {{message}}
   Источник: {{source}}
   ```

4. **Получите ключи:**
   - Service ID (из Email Services) (service_zkgm2lx)
   - Template ID (из Templates) (Мини бриф template_r8aiwie) (Форма обратной связи template_2vmct1e)
   - Public Key (из Account → API Keys) RuNwcIKkYkbWUoPc6

5. **Добавьте EmailJS SDK в HTML:**
   Добавьте перед закрывающим тегом `</body>` в `index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
   ```

6. **Обновите функцию sendToCRM в assets/main.js:**
   ```javascript
   async function sendToCRM(lead){
     try{
       // Инициализация EmailJS (только один раз)
       if(typeof emailjs === 'undefined'){
         console.error('EmailJS не загружен');
         return;
       }
       
       // Если еще не инициализирован
       if(!window.emailjsInitialized){
         emailjs.init('YOUR_PUBLIC_KEY'); // Замените на ваш Public Key
         window.emailjsInitialized = true;
       }
       
       // Отправка
       await emailjs.send(
         'YOUR_SERVICE_ID', // Замените на ваш Service ID
         'YOUR_TEMPLATE_ID', // Замените на ваш Template ID
         {
           formType: lead.formType || 'unknown',
           name: lead.name || '',
           email: lead.email || '',
           phone: lead.phone || '',
           company: lead.company || '',
           goal: lead.goal || '',
           timeline: lead.timeline || '',
           budget: lead.budget || '',
           message: lead.message || '',
           source: lead.source || ''
         }
       );
       
       console.log('Форма отправлена успешно');
     }catch(err){
       console.error('Ошибка отправки формы:', err);
       alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.');
     }
   }
   ```

---

### Вариант 2: Отправка в Telegram через Bot API

**Telegram Bot** — простой способ получать уведомления в Telegram.

#### Шаги настройки:

1. **Создайте Telegram бота:**
   - Найдите @BotFather в Telegram
   - Отправьте команду `/newbot`
   - Следуйте инструкциям и получите токен бота (например: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

2. **Получите Chat ID:**
   - Найдите @userinfobot в Telegram
   - Отправьте ему любое сообщение
   - Скопируйте ваш Chat ID (например: `123456789`)

3. **Обновите функцию sendToCRM в assets/main.js:**
   ```javascript
   async function sendToCRM(lead){
     try{
       const BOT_TOKEN = 'YOUR_BOT_TOKEN'; // Замените на токен вашего бота
       const CHAT_ID = 'YOUR_CHAT_ID'; // Замените на ваш Chat ID
       
       // Формируем сообщение
       const formTypeText = lead.formType === 'mini-brief' ? 'Мини-бриф' : 'Форма обратной связи';
       
       let message = `📧 <b>Новое сообщение с сайта Князев ПРО</b>\n\n`;
       message += `📋 <b>Тип формы:</b> ${formTypeText}\n`;
       message += `👤 <b>Имя:</b> ${lead.name || 'Не указано'}\n`;
       message += `📧 <b>Email:</b> ${lead.email || 'Не указано'}\n`;
       message += `📱 <b>Телефон:</b> ${lead.phone || 'Не указано'}\n`;
       
       if(lead.company) message += `🏢 <b>Компания:</b> ${lead.company}\n`;
       if(lead.goal) message += `🎯 <b>Цель видео:</b> ${lead.goal}\n`;
       if(lead.timeline) message += `📅 <b>Сроки:</b> ${lead.timeline}\n`;
       if(lead.budget) message += `💰 <b>Бюджет:</b> ${lead.budget}\n`;
       if(lead.message) message += `💬 <b>Сообщение:</b> ${lead.message}\n`;
       if(lead.source) message += `🔗 <b>Источник:</b> ${lead.source}\n`;
       
       // Отправка в Telegram
       const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify({
           chat_id: CHAT_ID,
           text: message,
           parse_mode: 'HTML'
         })
       });
       
       if(!response.ok){
         throw new Error('Ошибка отправки в Telegram');
       }
       
       console.log('Сообщение отправлено в Telegram');
     }catch(err){
       console.error('Ошибка отправки в Telegram:', err);
       alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.');
     }
   }
   ```

**⚠️ ВАЖНО:** Не публикуйте токен бота в открытом репозитории! Используйте переменные окружения или настройте через бэкенд.

---

### Вариант 3: Использование бэкенд-сервера (Безопасный вариант)

Создайте простой сервер (Node.js, PHP, Python) для обработки форм.

#### Пример для Node.js + Express:

1. **Создайте файл `server.js`:**
   ```javascript
   const express = require('express');
   const nodemailer = require('nodemailer');
   const cors = require('cors');
   const app = express();
   
   app.use(cors());
   app.use(express.json());
   
   // Настройка отправки email через Gmail
   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: 'your-email@gmail.com',
       pass: 'your-app-password' // Пароль приложения из настроек Gmail
     }
   });
   
   app.post('/api/send-form', async (req, res) => {
     try {
       const { formType, name, email, phone, company, goal, timeline, budget, message, source } = req.body;
       
       const mailOptions = {
         from: 'your-email@gmail.com',
         to: 'recipient@example.com', // Ваш email для получения заявок
         subject: `Новая заявка: ${formType === 'mini-brief' ? 'Мини-бриф' : 'Форма обратной связи'}`,
         html: `
           <h2>Новое сообщение с сайта Князев ПРО</h2>
           <p><strong>Тип формы:</strong> ${formType}</p>
           <p><strong>Имя:</strong> ${name}</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Телефон:</strong> ${phone}</p>
           ${company ? `<p><strong>Компания:</strong> ${company}</p>` : ''}
           ${goal ? `<p><strong>Цель видео:</strong> ${goal}</p>` : ''}
           ${timeline ? `<p><strong>Сроки:</strong> ${timeline}</p>` : ''}
           ${budget ? `<p><strong>Бюджет:</strong> ${budget}</p>` : ''}
           ${message ? `<p><strong>Сообщение:</strong> ${message}</p>` : ''}
           ${source ? `<p><strong>Источник:</strong> ${source}</p>` : ''}
         `
       };
       
       await transporter.sendMail(mailOptions);
       res.json({ success: true });
     } catch (error) {
       console.error('Ошибка отправки:', error);
       res.status(500).json({ success: false, error: error.message });
     }
   });
   
   app.listen(3000, () => {
     console.log('Сервер запущен на порту 3000');
   });
   ```

2. **Обновите функцию sendToCRM в assets/main.js:**
   ```javascript
   async function sendToCRM(lead){
     try{
       const response = await fetch('https://your-domain.com/api/send-form', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
         },
         body: JSON.stringify(lead)
       });
       
       if(!response.ok){
         throw new Error('Ошибка отправки');
       }
       
       console.log('Форма отправлена успешно');
     }catch(err){
       console.error('Ошибка отправки формы:', err);
       alert('Произошла ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь с нами напрямую.');
     }
   }
   ```

---

### Вариант 4: Google Forms + Google Apps Script (Бесплатный вариант)

1. Создайте Google Form с нужными полями
2. Используйте Google Apps Script для обработки
3. Настройте отправку уведомлений на email

---

## Рекомендации

1. **Для быстрого старта:** Используйте EmailJS (Вариант 1) — настройка за 10 минут
2. **Для мобильных уведомлений:** Используйте Telegram Bot (Вариант 2) — удобно получать заявки в реальном времени
3. **Для продакшена:** Используйте бэкенд-сервер (Вариант 3) — максимальная безопасность и контроль

## Проверка работы

После настройки любого из вариантов:

1. Откройте сайт в браузере
2. Заполните любую из форм (обратной связи или мини-бриф)
3. Отправьте форму
4. Проверьте получение данных на указанный email/Telegram/сервер

## Текущая структура данных

Обе формы отправляют объект `lead` со следующими полями:

- `formType` - тип формы: `'consultation'` или `'mini-brief'`
- `name` - имя
- `email` - email
- `phone` - телефон
- `company` - название компании (только для формы обратной связи)
- `message` - сообщение (только для формы обратной связи)
- `goal` - цель видео (только для мини-брифа)
- `timeline` - сроки реализации (только для мини-брифа)
- `budget` - бюджет (только для мини-брифа)
- `source` - UTM-параметры из URL (если есть)

