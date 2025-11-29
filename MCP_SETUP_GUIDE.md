# Инструкция по настройке MCP серверов в Cursor

## Проблема
В логах Cursor обнаружена ошибка: **"No server info found"** — это означает, что MCP серверы (Docker и Playwright) не настроены или не запущены.

## Решение

### Шаг 1: Откройте настройки MCP в Cursor

1. Откройте Cursor
2. Нажмите `Ctrl + Shift + P` (или `Cmd + Shift + P` на Mac)
3. Введите: **"MCP"** или **"Model Context Protocol"**
4. Выберите команду для настройки MCP серверов

### Шаг 2: Настройка Docker MCP сервера

Если в Cursor есть встроенная настройка MCP, добавьте конфигурацию для Docker:

```json
{
  "mcpServers": {
    "docker": {
      "command": "docker",
      "args": ["run", "-i", "--rm", "mcp/docker"]
    }
  }
}
```

### Шаг 3: Настройка Playwright MCP сервера

Для Playwright MCP сервера:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp"]
    }
  }
}
```

### Альтернативный способ: Ручная настройка через конфигурационный файл

1. Найдите файл конфигурации Cursor (обычно в `%APPDATA%\Cursor\User\settings.json` или в настройках MCP)
2. Добавьте конфигурацию MCP серверов

### Шаг 4: Проверка установки

Убедитесь, что у вас установлены:
- ✅ **Docker** — версия 28.5.1 (установлена)
- ✅ **Playwright** — версия 1.57.0 (установлена)
- ✅ **Node.js** — для запуска Playwright MCP

### Шаг 5: Перезапуск Cursor

После настройки:
1. Сохраните конфигурацию
2. Полностью закройте Cursor
3. Запустите Cursor заново
4. Проверьте, что ошибки исчезли

## Проверка работы MCP серверов

После перезапуска Cursor проверьте:
1. Откройте панель MCP (если доступна)
2. Убедитесь, что Docker и Playwright серверы показывают статус "Connected" или "Running"
3. Проверьте логи: `%APPDATA%\Cursor\logs\` — не должно быть ошибок "No server info found"

## Если проблема сохраняется

1. **Проверьте версию Cursor** — обновите до последней версии
2. **Проверьте права доступа** — убедитесь, что Cursor имеет права на запуск Docker и Node.js
3. **Проверьте переменные окружения** — Docker и Node.js должны быть в PATH
4. **Проверьте логи** — посмотрите подробные ошибки в логах Cursor

## Дополнительная информация

- Docker MCP: https://github.com/modelcontextprotocol/servers/tree/main/src/docker
- Playwright MCP: https://github.com/modelcontextprotocol/servers/tree/main/src/playwright

---

**Примечание:** Конфигурация MCP может отличаться в зависимости от версии Cursor. Если описанные выше шаги не работают, проверьте документацию для вашей версии Cursor.


