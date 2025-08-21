# Project Template

🚀 Универсальный шаблон для разработки веб-приложений с современным технологическим стеком.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)

## ✨ Особенности

- **Full-stack решение** - NestJS + Next.js
- **TypeScript** - Полная типизация
- **Docker** - Готовая контейнеризация
- **MongoDB** - NoSQL база данных
- **Hot Reload** - Быстрая разработка
- **Готовая структура** - Легко расширяемая архитектура

## 🛠 Технологический стек

### Backend
- **NestJS** - Node.js фреймворк для API
- **MongoDB** - NoSQL база данных
- **TypeScript** - типизированный JavaScript
- **Mongoose** - ODM для MongoDB

### Frontend
- **Next.js** - React фреймворк с SSR для SEO
- **TypeScript** - типизированный JavaScript
- **Zustand** - легкий state manager
- **Tailwind CSS** - utility-first CSS фреймворк
- **Axios** - HTTP клиент

### DevOps
- **Docker** - контейнеризация
- **Docker Compose** - оркестрация сервисов

## 🚀 Быстрый старт

### Предварительные требования

- Docker Desktop
- Docker Compose

### Запуск приложения

1. **Клонируйте репозиторий**:
```bash
git clone https://github.com/your-username/project-template.git
cd project-template
```

2. **Запустите все сервисы**:
```bash
docker-compose up --build
```

3. **Приложение будет доступно по адресам**:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:3001
   - **MongoDB**: localhost:27017

### Остановка приложения

```bash
docker-compose down
```

### Очистка данных

Для полной очистки включая базу данных:
```bash
docker-compose down -v
```

## 📁 Архитектура

```
template/
├── backend/                 # NestJS API сервер
│   ├── src/
│   │   ├── users/          # Модуль пользователей
│   │   ├── app.module.ts   # Главный модуль
│   │   └── main.ts         # Точка входа
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Next.js приложение
│   ├── src/
│   │   ├── app/           # App Router страницы
│   │   ├── store/         # Zustand stores
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Утилиты и API клиент
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml      # Конфигурация Docker Compose
├── SETUP.md               # Инструкции по настройке
└── README.md
```

## 🔌 API Endpoints

### Users
- `GET /users` - Получить всех пользователей
- `GET /users/:id` - Получить пользователя по ID
- `POST /users` - Создать нового пользователя
- `PATCH /users/:id` - Обновить пользователя
- `DELETE /users/:id` - Удалить пользователя

## 🛠 Разработка

### Hot Reload
Все сервисы настроены с поддержкой hot reload:
- Backend автоматически перезапускается при изменении .ts файлов
- Frontend автоматически обновляется при изменении компонентов
- Изменения сохраняются благодаря volume mapping

### Логи
Для просмотра логов конкретного сервиса:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### База данных
MongoDB данные сохраняются в Docker volume `mongodb_data` и не удаляются при перезапуске контейнеров.

## 📖 Документация

Подробные инструкции по настройке и расширению проекта смотрите в [SETUP.md](./SETUP.md).

## 🎯 Начальная настройка

После клонирования шаблона рекомендуется:

1. **Обновить название проекта** в `package.json` файлах
2. **Настроить переменные окружения** для production
3. **Добавить дополнительные модули** в backend
4. **Настроить роутинг** в frontend
5. **Добавить аутентификацию** при необходимости

## 🔧 Структура для расширения

### Backend модули
- `src/auth/` - Аутентификация и авторизация
- `src/common/` - Общие утилиты и декораторы
- `src/config/` - Конфигурация приложения
- `src/database/` - Настройки базы данных

### Frontend компоненты
- `src/components/` - Переиспользуемые компоненты
- `src/pages/` - Страницы приложения
- `src/types/` - TypeScript типы
- `src/utils/` - Утилиты и хелперы

## 🚧 Планируемый функционал

- [ ] Аутентификация пользователей
- [ ] Система ролей и разрешений
- [ ] Файловый менеджер
- [ ] API документация (Swagger)
- [ ] Тестирование (Jest, Cypress)
- [ ] CI/CD pipeline
- [ ] Мониторинг и логирование

## 🤝 Контрибьюторы

Проект находится в активной разработке. Мы приветствуем вклад сообщества!

### Как внести вклад

1. Fork репозиторий
2. Создайте feature branch (`git checkout -b feature/amazing-feature`)
3. Commit изменения (`git commit -m 'Add some amazing feature'`)
4. Push в branch (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект лицензирован под MIT License - смотрите файл [LICENSE](./LICENSE) для деталей.

## 🙏 Благодарности

- [NestJS](https://nestjs.com/) - за отличный фреймворк
- [Next.js](https://nextjs.org/) - за React фреймворк
- [Tailwind CSS](https://tailwindcss.com/) - за utility-first CSS
- [Zustand](https://github.com/pmndrs/zustand) - за простой state manager 