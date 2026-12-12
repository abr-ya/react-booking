# React Hotel Booking App

SPA для поиска и бронирования отелей: React 18 + TypeScript + Vite + Redux Toolkit.
Публичная часть (поиск, страница отеля, регистрация/логин) + админ-часть (список отелей, создание отеля). Данные — с внешнего REST API.

## Быстрый старт

```bash
npm install
echo "VITE_API_URL=<url вашего API>" > .env
npm run dev
```

## Скрипты

| Команда          | Описание                                              |
| ---------------- | ----------------------------------------------------- |
| `npm run dev`    | dev-сервер Vite                                       |
| `npm run build`  | проверка типов (`tsc`) + production-сборка            |
| `npm run build-n`| сборка для Netlify (генерирует `.env` через `nenv.js`)|
| `npm run lint`   | ESLint (только ошибки)                                |
| `npm run fix`    | ESLint с авто-фиксами                                 |
| `npm run preview`| локальный предпросмотр `dist`                         |

## Стек

React 18 · TypeScript · Vite · Redux Toolkit · react-router-dom v6 · react-hook-form + yup · axios · CSS Modules / SCSS

## Документация для контрибьюторов и ИИ-агентов

Подробности о структуре, соглашениях и рабочих процессах — в [AGENTS.md](AGENTS.md).
