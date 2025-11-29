# Шаблоны EmailJS для форм

## Шаблон 1: Форма обратной связи (Consultation Form)

**Subject (Тема письма):**
```
Новая заявка: Форма обратной связи | Князев ПРО
```

**Email Content (Содержимое письма):**
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background-color: #0A0A0A;
      color: #E0D4B8;
      padding: 20px;
      text-align: center;
      margin-bottom: 30px;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
    }
    .content {
      background-color: #f9f9f9;
      padding: 25px;
      border-radius: 5px;
    }
    .field {
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid #e0e0e0;
    }
    .field:last-child {
      border-bottom: none;
    }
    .label {
      font-weight: bold;
      color: #0A0A0A;
      display: block;
      margin-bottom: 5px;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .value {
      color: #555;
      font-size: 16px;
      padding: 8px 0;
    }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #0A0A0A;
      text-align: center;
      color: #999;
      font-size: 12px;
    }
    .message-box {
      background-color: #fff;
      padding: 15px;
      border-left: 4px solid #0A0A0A;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🎬 КНЯЗЕВ ПРО</h1>
    <p style="margin: 5px 0 0 0; font-size: 14px;">Новая заявка с сайта</p>
  </div>
  
  <div class="content">
    <div class="field">
      <span class="label">Тип формы</span>
      <div class="value">📋 Форма обратной связи</div>
    </div>
    
    <div class="field">
      <span class="label">Имя</span>
      <div class="value">{{name}}</div>
    </div>
    
    <div class="field">
      <span class="label">Email</span>
      <div class="value">
        <a href="mailto:{{email}}" style="color: #0A0A0A; text-decoration: none;">{{email}}</a>
      </div>
    </div>
    
    <div class="field">
      <span class="label">Телефон</span>
      <div class="value">
        <a href="tel:{{phone}}" style="color: #0A0A0A; text-decoration: none;">{{phone}}</a>
      </div>
    </div>
    
    {{#company}}
    <div class="field">
      <span class="label">Название компании</span>
      <div class="value">{{company}}</div>
    </div>
    {{/company}}
    
    {{#message}}
    <div class="field">
      <span class="label">Сообщение</span>
      <div class="message-box">{{message}}</div>
    </div>
    {{/message}}
    
    {{#source}}
    <div class="field">
      <span class="label">Источник (UTM)</span>
      <div class="value" style="font-size: 12px; color: #999;">{{source}}</div>
    </div>
    {{/source}}
  </div>
  
  <div class="footer">
    <p>Это письмо было отправлено автоматически с сайта knyazevpro.com</p>
    <p style="margin-top: 10px;">
      <a href="mailto:{{email}}" style="color: #0A0A0A; text-decoration: none; font-weight: bold;">✉ Ответить клиенту</a>
    </p>
  </div>
</body>
</html>
```

**Plain Text Version (Текстовая версия для EmailJS):**
```
🎬 КНЯЗЕВ ПРО - Новая заявка с сайта

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 ТИП ФОРМЫ: Форма обратной связи

👤 ИМЯ: {{name}}

📧 EMAIL: {{email}}

📱 ТЕЛЕФОН: {{phone}}

{{#company}}
🏢 КОМПАНИЯ: {{company}}
{{/company}}

{{#message}}
💬 СООБЩЕНИЕ:
{{message}}
{{/message}}

{{#source}}
🔗 ИСТОЧНИК (UTM): {{source}}
{{/source}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ответить клиенту: {{email}}

Это письмо было отправлено автоматически с сайта knyazevpro.com
```

---

## Шаблон 2: Мини-бриф (Mini-Brief Form)

**Subject (Тема письма):**
```
🔥 Новая заявка: Мини-бриф | Князев ПРО
```

**Email Content (Содержимое письма):**
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background-color: #0A0A0A;
      color: #E0D4B8;
      padding: 20px;
      text-align: center;
      margin-bottom: 30px;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
    }
    .badge {
      display: inline-block;
      background-color: #E0D4B8;
      color: #0A0A0A;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 20px;
    }
    .content {
      background-color: #f9f9f9;
      padding: 25px;
      border-radius: 5px;
    }
    .section {
      margin-bottom: 25px;
      padding-bottom: 20px;
      border-bottom: 1px solid #e0e0e0;
    }
    .section:last-child {
      border-bottom: none;
    }
    .section-title {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #999;
      margin-bottom: 10px;
    }
    .field {
      margin-bottom: 15px;
    }
    .field:last-child {
      margin-bottom: 0;
    }
    .label {
      font-weight: bold;
      color: #0A0A0A;
      display: block;
      margin-bottom: 5px;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .value {
      color: #555;
      font-size: 16px;
      padding: 8px 0;
    }
    .highlight {
      background-color: #fff;
      padding: 12px 15px;
      border-left: 4px solid #0A0A0A;
      margin-top: 8px;
    }
    .footer {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #0A0A0A;
      text-align: center;
      color: #999;
      font-size: 12px;
    }
    .cta-button {
      display: inline-block;
      background-color: #0A0A0A;
      color: #E0D4B8;
      padding: 12px 30px;
      text-decoration: none;
      border-radius: 5px;
      margin-top: 15px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🎬 КНЯЗЕВ ПРО</h1>
    <p style="margin: 5px 0 0 0; font-size: 14px;">Новая заявка: Мини-бриф</p>
  </div>
  
  <div class="content">
    <div style="text-align: center;">
      <span class="badge">🔥 ПРИОРИТЕТНАЯ ЗАЯВКА</span>
    </div>
    
    <div class="section">
      <div class="section-title">Контактная информация</div>
      
      <div class="field">
        <span class="label">Имя</span>
        <div class="value">{{name}}</div>
      </div>
      
      <div class="field">
        <span class="label">Email</span>
        <div class="value">
          <a href="mailto:{{email}}" style="color: #0A0A0A; text-decoration: none;">{{email}}</a>
        </div>
      </div>
      
      <div class="field">
        <span class="label">Телефон</span>
        <div class="value">
          <a href="tel:{{phone}}" style="color: #0A0A0A; text-decoration: none;">{{phone}}</a>
        </div>
      </div>
    </div>
    
    <div class="section">
      <div class="section-title">Детали проекта</div>
      
      <div class="field">
        <span class="label">Цель видео</span>
        <div class="highlight">{{goal}}</div>
      </div>
      
      <div class="field">
        <span class="label">Сроки реализации</span>
        <div class="highlight">{{timeline}}</div>
      </div>
      
      <div class="field">
        <span class="label">Бюджет</span>
        <div class="highlight" style="font-size: 18px; font-weight: bold; color: #0A0A0A;">{{budget}}</div>
      </div>
    </div>
    
    {{#source}}
    <div class="section">
      <div class="section-title">Аналитика</div>
      <div class="value" style="font-size: 12px; color: #999;">{{source}}</div>
    </div>
    {{/source}}
  </div>
  
  <div class="footer">
    <p>Это письмо было отправлено автоматически с сайта knyazevpro.com</p>
    <p style="margin-top: 15px;">
      <a href="mailto:{{email}}" class="cta-button">✉ Ответить клиенту</a>
    </p>
  </div>
</body>
</html>
```

**Plain Text Version (Текстовая версия для EmailJS):**
```
🎬 КНЯЗЕВ ПРО - Новая заявка: Мини-бриф

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔥 ПРИОРИТЕТНАЯ ЗАЯВКА

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 КОНТАКТНАЯ ИНФОРМАЦИЯ

👤 ИМЯ: {{name}}

📧 EMAIL: {{email}}

📱 ТЕЛЕФОН: {{phone}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 ДЕТАЛИ ПРОЕКТА

🎬 ЦЕЛЬ ВИДЕО:
{{goal}}

📅 СРОКИ РЕАЛИЗАЦИИ:
{{timeline}}

💰 БЮДЖЕТ:
{{budget}}

{{#source}}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔗 ИСТОЧНИК (UTM): {{source}}
{{/source}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Ответить клиенту: {{email}}

Это письмо было отправлено автоматически с сайта knyazevpro.com
```

---

## Инструкция по настройке в EmailJS

### Шаг 1: Создание шаблонов

1. Зайдите в EmailJS Dashboard → **Templates**
2. Нажмите **Create New Template**

### Шаг 2: Настройка первого шаблона (Форма обратной связи)

1. **Template Name:** `Форма обратной связи`
2. **Subject:** Скопируйте тему из шаблона 1 выше
3. **Content:** 
   - Выберите **HTML** формат
   - Скопируйте HTML-код из шаблона 1
4. **Plain Text Alternative (опционально):** Скопируйте текстовую версию
5. Сохраните шаблон и **скопируйте Template ID**

### Шаг 3: Настройка второго шаблона (Мини-бриф)

1. **Template Name:** `Мини-бриф`
2. **Subject:** Скопируйте тему из шаблона 2 выше
3. **Content:**
   - Выберите **HTML** формат
   - Скопируйте HTML-код из шаблона 2
4. **Plain Text Alternative (опционально):** Скопируйте текстовую версию
5. Сохраните шаблон и **скопируйте Template ID**

### Шаг 4: Обновление кода в main.js

После создания шаблонов обновите функцию `sendToCRM` в `assets/main.js`:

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
      emailjs.init('YOUR_PUBLIC_KEY'); // Замените на ваш Public Key из Account → API Keys
      window.emailjsInitialized = true;
    }
    
    // Определяем какой шаблон использовать
    const templateId = lead.formType === 'mini-brief' 
      ? 'YOUR_MINI_BRIEF_TEMPLATE_ID'  // ID шаблона "Мини-бриф"
      : 'YOUR_CONSULTATION_TEMPLATE_ID'; // ID шаблона "Форма обратной связи"
    
    // Отправка
    await emailjs.send(
      'YOUR_SERVICE_ID', // Service ID из Email Services
      templateId,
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

### Шаг 5: Добавление EmailJS SDK в HTML

Добавьте перед закрывающим тегом `</body>` в `index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
```

---

## Важные переменные для шаблонов

### Для формы обратной связи:
- `{{name}}` - имя клиента
- `{{email}}` - email клиента
- `{{phone}}` - телефон клиента
- `{{company}}` - название компании (может быть пустым)
- `{{message}}` - сообщение (может быть пустым)
- `{{source}}` - UTM-параметры (может быть пустым)

### Для мини-брифа:
- `{{name}}` - имя клиента
- `{{email}}` - email клиента
- `{{phone}}` - телефон клиента
- `{{goal}}` - цель видео
- `{{timeline}}` - сроки реализации
- `{{budget}}` - бюджет
- `{{source}}` - UTM-параметры (может быть пустым)

**Примечание:** Синтаксис `{{#variable}}...{{/variable}}` используется для условного отображения - блок отобразится только если переменная не пустая.

