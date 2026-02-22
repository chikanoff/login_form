# Форма регистрации юридического лица

Форма регистрации с валидацией и интеграцией с Dadata.ru API для автозаполнения данных компании по ИНН.

## Стек

- React 19, TypeScript, Vite
- Effector - управление состоянием
- Ant Design 6 - UI-компоненты
- Zod - валидация форм
- Axios - HTTP-клиент
- Patronum - утилиты для Effector (debounce)

## Запуск

```bash
pnpm install
cp .env.example .env   # указать VITE_DADATA_API_TOKEN
pnpm dev
```

## Структура

```
src/
  api/dadata/        — клиент и запросы к Dadata API
  store/             — Effector-стор (события, эффекты, валидация)
  pages/SignUp/      — страница регистрации и компоненты формы
  types/             — TypeScript-типы и Zod-схемы
  App.tsx            — корневой компонент с ConfigProvider
```
