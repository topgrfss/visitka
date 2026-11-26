# visitka

One-page сайт-визитка: React 18 + Vite + TypeScript + TailwindCSS + Framer Motion + lucide-react, с particle-фоном на React Three Fiber.

## Запуск

```bash
npm install
npm run dev        # dev-сервер на http://localhost:8000
npm run build      # tsc --noEmit + production-сборка в dist/
npm run preview    # предпросмотр собранного dist/ на :8000
```

Проверки качества:

```bash
npm run lint       # eslint (src/**/*.{ts,tsx})
npm run typecheck  # tsc --noEmit
npm audit          # уязвимости зависимостей
```

## Структура

- `src/data/content.ts` — **все тексты и ссылки главной** (имя Lockins, три направления, три проекта, статы, Telegram-хендл `@reticulumformatio3`). Тексты от лица «мы».
- `src/data/directions.ts` — контент трёх страниц-презентаций по направлениям.
- `src/components/` — секции (`Hero`, `Services`, `OtherProjects`, `Beyond`, `TelegramCTA`, `Footer`), полноэкранные слайды (`DirectionPage`) и эффекты (`ParticleField`, `AuroraBackground`, `NoiseOverlay`, `GlowCursor`, `TiltCard`).
- `src/index.css` — тема Tailwind v4 (цвета, шрифты, aurora-keyframes, утилиты `glass`/`text-gradient`/`shadow-glow`).

## Особенности

- Светлая тема `paper`, тёмный блок направлений; акценты `#2448E8`, `#FA6845`, `#C8EE57`.
- Particle-фон блока направлений на R3F: медленный дрейф + параллакс за мышью; на мобильных — больше звёзд при DPR 1, плюс CSS-звёзды как фолбэк без WebGL и при `prefers-reduced-motion`.
- Страницы направлений: `#/directions/signs`, `#/directions/production`, `#/directions/audit` — полноэкранные слайды со свайпами, клавиатурой, точками и прогрессом. Хеш-роутинг работает на статическом хостинге.
- 3D-tilt карточек направлений; на touch-устройствах и при `prefers-reduced-motion` эффекты отключаются.
- Адаптив: 375 / 768 / 1280 / 1920. Smooth scroll. SEO + OG-теги в `index.html`.
- Деплой на `https://lockins.online` — `./deploy` (линт, типы, сборка, атомарная замена на сервере).
