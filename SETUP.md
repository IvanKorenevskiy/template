# Настройка шаблона проекта

Этот файл содержит инструкции по настройке универсального шаблона для вашего нового проекта.

## Быстрый старт

1. **Клонируйте шаблон**:
```bash
git clone <repository-url> your-project-name
cd your-project-name
```

2. **Обновите названия проекта**:
   - В `frontend/package.json` измените `name` на `your-project-frontend`
   - В `backend/package.json` измените `name` на `your-project-backend`
   - В `docker-compose.yml` обновите `container_name` для всех сервисов

3. **Настройте переменные окружения**:
   - Создайте `.env` файлы в папках `backend/` и `frontend/`
   - Обновите `MONGODB_URI` в `docker-compose.yml` если необходимо

4. **Запустите проект**:
```bash
docker-compose up --build
```

## Структура для расширения

### Backend (NestJS)

#### Добавление новых модулей:
```bash
cd backend
nest generate module users
nest generate controller users
nest generate service users
```

#### Рекомендуемая структура:
```
src/
├── auth/           # Аутентификация
├── common/         # Общие утилиты
├── config/         # Конфигурация
├── database/       # Настройки БД
├── users/          # Модуль пользователей
├── [your-module]/  # Ваши модули
├── app.module.ts
└── main.ts
```

#### Добавление валидации:
```typescript
// dto/create-user.dto.ts
import { IsEmail, IsString, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsOptional()
  @IsString()
  phoneNumber?: string;
}
```

### Frontend (Next.js)

#### Добавление новых страниц:
```bash
# Создайте файлы в src/app/
src/app/
├── users/
│   └── page.tsx
├── dashboard/
│   └── page.tsx
└── page.tsx
```

#### Рекомендуемая структура:
```
src/
├── app/           # App Router страницы
├── components/    # Переиспользуемые компоненты
├── hooks/         # Custom React hooks
├── lib/           # Утилиты и API клиент
├── store/         # Zustand stores
├── types/         # TypeScript типы
└── utils/         # Хелперы
```

#### Добавление новых API методов:
```typescript
// lib/api.ts
export const api = {
  users: {
    getAll: () => axios.get('/users'),
    create: (data: CreateUserRequest) => axios.post('/users', data),
    update: (id: string, data: UpdateUserRequest) => axios.patch(`/users/${id}`, data),
    delete: (id: string) => axios.delete(`/users/${id}`),
  },
  // Добавьте ваши API методы здесь
};
```

## Настройка аутентификации

### Backend (JWT):
```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt
```

### Frontend (Auth Store):
```typescript
// store/authStore.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  token: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: async (credentials) => {
    // Реализация логина
  },
  logout: () => set({ user: null, token: null }),
}));
```

## Настройка базы данных

### Добавление новых схем:
```typescript
// src/[module]/[entity].schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class YourEntity extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;
}

export const YourEntitySchema = SchemaFactory.createForClass(YourEntity);
```

## Настройка тестирования

### Backend тесты:
```bash
npm install --save-dev @nestjs/testing jest @types/jest
```

### Frontend тесты:
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom
```

## Деплой

### Production переменные окружения:
```bash
# backend/.env.production
NODE_ENV=production
MONGODB_URI=mongodb://your-production-db
JWT_SECRET=your-secret-key

# frontend/.env.production
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

### Docker Production:
```bash
docker-compose -f docker-compose.prod.yml up --build
```

## Полезные команды

```bash
# Очистка Docker
docker-compose down -v
docker system prune -a

# Просмотр логов
docker-compose logs -f backend
docker-compose logs -f frontend

# Пересборка конкретного сервиса
docker-compose up --build backend

# Запуск в production режиме
NODE_ENV=production docker-compose up --build
```

## Следующие шаги

1. Добавьте аутентификацию
2. Настройте CORS для production
3. Добавьте валидацию данных
4. Настройте логирование
5. Добавьте тесты
6. Настройте CI/CD pipeline
7. Добавьте мониторинг 