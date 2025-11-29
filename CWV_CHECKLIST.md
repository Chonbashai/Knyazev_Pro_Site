# Чек-лист Core Web Vitals и оптимизации производительности

## Целевые метрики

- **LCP (Largest Contentful Paint)**: ≤ 2.5s на 75-м перцентиле
- **INP (Interaction to Next Paint)**: ≤ 200ms на 75-м перцентиле
- **CLS (Cumulative Layout Shift)**: ≤ 0.1 на 75-м перцентиле

## Реализованные оптимизации

### ✅ Meta viewport
- Обновлен во всех HTML файлах с `viewport-fit=cover`
- Проверено отсутствие горизонтального скролла

### ✅ Responsive images
- Добавлены `srcset` и `sizes` для всех изображений
- Указаны `width` и `height` для предотвращения CLS
- Включен `loading="lazy"` для не-критичных изображений

### ✅ Оптимизация видео
- Hero-видео использует `preload="metadata"` вместо `preload="auto"`
- Rutube iframe загружаются через Intersection Observer (lazy-loading)

### ✅ Preconnect и preload
- `preconnect` для критичных сторонних источников (cdn.jsdelivr.net, rutube.ru)
- `dns-prefetch` для не-критичных доменов (соцсети)
- `preload` для критичных CSS и hero-изображений

### ✅ SEO файлы
- `robots.txt` создан и настроен
- `sitemap.xml` со всеми страницами сайта
- Meta robots теги добавлены на все страницы

### ✅ Open Graph метатеги
- Добавлены на все страницы с уникальными значениями
- Включают title, description, image, url, type

### ✅ Content Security Policy
- Базовая CSP в режиме Report-Only
- Разрешения для всех используемых доменов

### ✅ PWA манифест
- `app.webmanifest` создан
- Подключен через `<link rel="manifest">` на всех страницах
- **Примечание**: Необходимо создать иконки 192x192 и 512x512 в `assets/icons/`

### ✅ Типографика
- `text-wrap: balance` для заголовков
- `text-wrap: pretty` для основного текста
- `hyphens: auto` для русского текста
- Typograf интегрирован и работает

## Проверка метрик

### Lighthouse (Chrome DevTools)

1. Откройте Chrome DevTools (F12)
2. Перейдите на вкладку "Lighthouse"
3. Выберите категории: Performance, Accessibility, Best Practices, SEO
4. Выберите устройство: Mobile или Desktop
5. Нажмите "Analyze page load"

**Целевые показатели:**
- Performance: ≥ 90
- Accessibility: ≥ 90
- Best Practices: ≥ 90
- SEO: ≥ 90

### Core Web Vitals (Chrome DevTools)

1. Откройте Chrome DevTools (F12)
2. Перейдите на вкладку "Performance"
3. Включите "Web Vitals" в настройках
4. Запишите сессию загрузки страницы
5. Проверьте метрики в отчете

### PageSpeed Insights

1. Перейдите на https://pagespeed.web.dev/
2. Введите URL вашего сайта
3. Выберите устройство (Mobile/Desktop)
4. Нажмите "Analyze"
5. Проверьте Core Web Vitals в отчете

### Chrome User Experience Report (CrUX)

1. Перейдите на https://pagespeed.web.dev/
2. Введите URL вашего сайта
3. Просмотрите данные реальных пользователей (требуется индексация сайта)

## Регулярные проверки

### Перед деплоем
- [ ] Запустить Lighthouse для всех страниц
- [ ] Проверить отсутствие ошибок в консоли
- [ ] Проверить загрузку всех критичных ресурсов
- [ ] Проверить работу lazy-loading изображений

### Еженедельно
- [ ] Проверить метрики через PageSpeed Insights
- [ ] Проверить отчёты CSP (если настроен endpoint для отчетов)
- [ ] Проверить загрузку страниц на мобильных устройствах

### Ежемесячно
- [ ] Анализ Core Web Vitals через CrUX (если доступен)
- [ ] Проверка загрузки иконок PWA
- [ ] Обновление sitemap.xml при добавлении новых страниц

## Заметки для разработчиков

### Обновление доменов
Перед деплоем обновите:
- `robots.txt`: замените `yourdomain.com` на реальный домен
- `sitemap.xml`: замените `yourdomain.com` на реальный домен
- Open Graph метатеги: замените `yourdomain.com` на реальный домен

### Создание PWA иконок
1. Используйте существующие логотипы из `assets/img/logo _ pattern/raster/png/`
2. Создайте иконки размером 192x192 и 512x512
3. Сохраните их в `assets/icons/` как `icon-192x192.png` и `icon-512x512.png`
4. Убедитесь, что иконки имеют прозрачный фон или фон цвета `#0A0A0A`

### Оптимизация изображений для srcset
Для полной оптимизации рекомендуется создать несколько размеров каждого изображения:
- Для маленьких экранов: 640w
- Для больших экранов: 1280w
- Обновите `srcset` атрибуты с реальными путями к оптимизированным изображениям

### CSP в продакшене
После тестирования CSP в режиме Report-Only:
1. Проверьте отчёты CSP в течение 1-2 недель
2. Исправьте все проблемы
3. Измените `Content-Security-Policy-Report-Only` на `Content-Security-Policy` для активации

## Полезные ссылки

- [Web.dev Core Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)

