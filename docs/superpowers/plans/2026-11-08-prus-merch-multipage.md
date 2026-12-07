# Прус Мерч — многостраничный сайт: план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Перейти от шаблонного лендинга к многостраничному сайту (/, /works, /about, /contacts, /privacy) с реальным портфолио из фото заказов, тёмной темой и формой заявок.

**Architecture:** Next.js 16 App Router со static export (свой хостинг). Дизайн-токены — CSS-переменные в `globals.scss` (светлая/тёмная темы через `data-theme`). Работы — данные в `data/works.ts`, чистая логика (фильтры, лайтбокс, валидация) — чистые функции/редьюсеры в `lib/` и `hooks/` под Vitest. Фото обрабатываются скриптом ImageMagick в `public/works/`.

**Tech Stack:** Next.js 16.2.6, React 19, TypeScript, Tailwind v4 + SCSS, lucide-react, Vitest (devDep), ImageMagick `convert`/`montage` (проверены в системе), Formspree (endpoint-заглушка).

**Spec:** `docs/superpowers/specs/2026-11-08-prus-merch-multipage-design.md` — план аргументируется от спеки; исполнители читают обе.

## Global Constraints

- **Next.js 16.2.6 отличается от привычного:** перед задачами, трогающими App Router/конфиг, читать `node_modules/next/dist/docs/` (правило AGENTS.md).
- Static export: `output: 'export'`, `images: { unoptimized: true }` в `next.config.ts`.
- Шрифты: Oswald 500/600 (`--font-oswald`) + Golos Text 400/500/600 (`--font-golos`), `subsets: ['latin','cyrillic']`, `display: 'swap'`, через `next/font/google`.
- Палитра (токены, вербатим из спеки): светлая `--paper:#F8F7F4; --card:#FFFFFF; --ink:#17171A; --muted:#5B5A55; --red:#D9341B;` краски `#1E5AA8 #1F7A4D #E8A517 #17171A`; тёмная `--paper:#17171A; --card:#212127; --ink:#F1EFE9; --muted:#A6A49C; --red:#E8482E;` текст-акцент `#FF6A50`, рамки `#3D3C44`, краски `#4E86D6 #3F9E6E #F0BE4A #F1EFE9`. Никаких других hex в компонентах — только `var(--…)`.
- Тема: `data-theme` на `<html>`, старт по `prefers-color-scheme` (inline-скрипт до отрисовки), переключение меняет только CSS-переменные. **Запрещены `localStorage`/`sessionStorage`.**
- Запрещено (анти-цели спеки): терракотовый, Playfair/Inter, «Клиент N» и любые заглушки, пустые чипы-фильтры, стрелки `→` в тексте ссылок, fade-up-анимации на каждой секции, hover-подъём карточек, капсовые надзаголовки, метки через `·` и «СЛОВО — фрагмент», моно-шрифт для данных.
- Движение: одна последовательность появления hero при загрузке; всё остальное — реакции на действия. `prefers-reduced-motion` отключает.
- Тексты сайта на русском, `lang="ru"`, одна `h1` на страницу, touch-target ≥ 44px, тело ≥ 16px, alt у всех изображений, focus-visible везде.
- Копирайт кнопок/CTA неизменен по сайту: «Получить расчёт». Форма одна, на `/contacts`; CTA-блок главной — ссылка на `/contacts`.
- Данные работ: `data/works.ts` в корне (репо без `src/`); публикуются только подтверждённые владельцем фото (сейчас 9, см. Task 3).
- Коммит после каждой задачи (и внутри — по смыслу шагов). Сообщения: `feat:`/`fix:`/`chore:` + суть по-русски или по-английски, в конце `Co-Authored-By: Claude Code <noreply@anthropic.com>`.

## Review Focus

1. **Чип-фильтра без работ** (метод/категория, где фото нет) не должен отображаться — `buildChips` строит чипы только из данных. Тест: Task 4 (`buildChips` с одним методом не выдаёт остальные).
2. **Лайтбокс с клавиатуры:** Esc закрывает, ←/→ листают с заворотом на границах, действия игнорируются при закрытом. Тесты редьюсера: Task 4; ручной прогон клавиатуры: Task 9 и Task 11.
3. **Форма:** пустое имя/контакт и «контакт без @ и без цифр» дают инлайн-ошибки; с endpoint-заглушкой отправка не уходит в сеть, а показывает успех (demo). Тесты: Task 7.
4. **Дисциплина токенов:** захардкоженный цвет в компоненте ломает тёмную тему. Проверка: `grep -RInE '#[0-9A-Fa-f]{3,8}' app components` (кроме `globals.scss`) пуст в Task 11; визуальная проверка обеих тем в Task 2.
5. **Целостность данных работ:** битый путь картинки, дубль `id`, пустой `client` должны ронять тесты до публикации. Тест: Task 3.

---

### Task 1: Static export, шрифты, метаданные

**Files:**
- Modify: `next.config.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: `--font-oswald` и `--font-golos` CSS-переменные на `<html>` (ими пользуются все последующие задачи); metadata-шаблон `%s — Прус Мерч`.

- [x] **Step 1: Прочитать доки Next 16**

`ls node_modules/next/dist/docs/` → прочитать разделы про `output: 'export'`, `images.unoptimized`, `next/font`, metadata. Сверить, что конфиг-ключи существуют в этой версии.

- [x] **Step 2: `next.config.ts`**

Добавить `output: 'export'` и `images: { unoptimized: true }`.

- [x] **Step 3: `app/layout.tsx`**

Заменить Inter+Playfair на:

```ts
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "cyrillic"], weight: ["500", "600"], display: "swap" });
const golos = Golos_Text({ variable: "--font-golos", subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], display: "swap" });
```

Metadata: `title: { default: "Прус Мерч — корпоративный мерч под ключ", template: "%s — Прус Мерч" }`, description из спеки §1. `lang="ru"` остаётся. `metadataBase` не задаём (домен неизвестен — спека, фаза 2).

- [x] **Step 4: Проверить сборку**

Run: `npm run build && ls out/index.html`
Expected: сборка успешна, `out/index.html` существует.

- [x] **Step 5: Commit**

`feat: static export + шрифты Oswald/Golos`

### Task 2: Токены, тёмная тема, ThemeToggle

**Files:**
- Modify: `app/globals.scss` (переписать)
- Modify: `app/layout.tsx` (inline-скрипт темы)
- Create: `components/ThemeToggle.tsx`
- Modify: `app/page.tsx` (только убрать обёртку ThemeProvider, сам файл перепишется в Task 8)
- Delete: `components/ThemeProvider.tsx`

**Interfaces:**
- Produces: полный набор CSS-переменных из Global Constraints в `:root` и `[data-theme="dark"]`; `color-scheme` соответственно; класс `.font-display { font-family: var(--font-oswald) }`; `components/ThemeToggle.tsx` — client-компонент без пропсов, иконки Sun/Moon из lucide-react, переключает `document.documentElement.dataset.theme` между `light`/`dark`.

- [x] **Step 1: `globals.scss`**

Токены обеих тем (значения вербатим из Global Constraints), `color-scheme: light` / `dark`, база: `body { background: var(--paper); color: var(--ink); font-family: var(--font-golos) }`, `:focus-visible { outline: 2px solid var(--red); outline-offset: 2px }`, краски торцов как переменные `--ink-red/--ink-blue/--ink-green/--ink-ochre/--ink-black` (+ тёмные варианты). Старые стили под Playfair/терракоту удалить.

- [x] **Step 2: inline-скрипт темы в `layout.tsx`**

В `<head>` до контента: `<script id="theme-init" dangerouslySetInnerHTML={{__html: "(function(){try{var m=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=m?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}})()"}} />`. На `<html>` уже есть `suppressHydrationWarning` (проверить, иначе добавить).

- [x] **Step 3: ThemeToggle + удалить ThemeProvider**

Кнопка ≥44px, `aria-label="Переключить тему"`, читает текущее значение `dataset.theme` при монтировании.

- [x] **Step 4: Проверить вручную + сборкой**

Run: `npm run dev` → переключение тем меняет все поверхности; перезагрузка в системной тёмной — тёмная сразу, без вспышки. Затем `npm run build`.
Expected: обе темы работают, сборка успешна.

- [x] **Step 5: Commit**

`feat: дизайн-токены и тёмная тема`

### Task 3: Фото-пайплайн, данные works, Vitest

**Files:**
- Create: `scripts/prepare-photos.sh`
- Create: `data/works.ts`
- Create: `docs/photo-attribution.md`
- Create: `vitest.config.ts`, `tests/works-data.test.ts`
- Modify: `package.json` (devDep `vitest`, script `"test": "vitest run"`)
- Create (генерируется скриптом): `public/works/work-01.jpg … work-39.jpg`, `docs/photo-attribution/contact-sheet.jpg`

**Interfaces:**
- Produces: тип `Work` и массив `works` (используют Task 6, 8, 9); файлы `public/works/work-NN.jpg` 1200×1200; команду `npm test`.

```ts
// data/works.ts
export type Ink = "red" | "blue" | "green" | "ochre" | "ink";
export type WorkCategory = "apparel" | "tableware" | "stationery" | "other"; // будущие категории
export type WorkFilter = "photo" | "equipment" | "logo" | "client-print";
export type Work = {
  id: string; image: string; client: string; method: string;
  filter: WorkFilter; category: WorkCategory;
  story?: string; featured?: boolean; ink: Ink;
};
```

- [x] **Step 1: Поставить Vitest**

`npm i -D vitest`; `vitest.config.ts`: `{ test: { environment: "node", include: ["tests/**/*.test.ts"] } }`; script `"test": "vitest run"`.

- [x] **Step 2: Написать падающий тест `tests/works-data.test.ts`**

Проверки: все `id` уникальны; `fs.existsSync("public" + w.image)` для каждого; `client`/`method` непустые; `ink` входит в список; `filter` валиден; `works.filter(w=>w.featured).length >= 4`; `works.length >= 9`.

- [x] **Step 3: Запустить, убедиться в падении**

Run: `npm test`
Expected: FAIL — `data/works.ts` не существует / файлы картинок не найдены.

- [x] **Step 4: Скрипт `scripts/prepare-photos.sh` и запуск**

Bash-скрипт (использовать `#!/usr/bin/env bash`, файлы с пробелами/скобками квотировать; **`export LC_ALL=C`** для детерминированной сортировки): сначала проверить `convert -list format | grep -i webp` — если делегата нет, упасть с сообщением «поставьте libwebp / imagemagick с webp» (без WebP скрипт не продолжать). Взять `momPhotos/*.HEIC` + `momPhotos/*.jpg`, отсортировать по имени, пронумеровать `work-01…work-39`, каждый:
`convert "$f" -resize 1200x1200^ -gravity center -extent 1200x1200 -modulate 112,105,100 -contrast-stretch 2%x2% -quality 82 "public/works/work-NN.jpg"` (полный кадр для лайтбокса) и `-resize 800x800 -quality 78 "public/works/work-NN.webp"` (сетка). В конце: `montage` пронумерованных превью (по 12, подпись `work-NN`) в `docs/photo-attribution/contact-sheet.jpg` и вывод таблицы «work-NN ← исходный файл». Проверить: `ls public/works/*.jpg | wc -l` → 39 и webp столько же.

- [x] **Step 5: `data/works.ts` — 9 подтверждённых записей**

Номера фото соответствуют сортировке `LC_ALL=C` (маппинг в Step 4; контрольные точки: work-03=764C57DD, work-06=FullSizeRender(1), work-11=IMG_2318, work-13=IMG_2354, work-14=IMG_2356, work-16=IMG_2494, work-17=IMG_2558, work-38=IMG_8269, work-39=a0133ac9):

```ts
const KAMCHATKA_STORY = "Постоянный заказчик за тысячи километров от Москвы: почти к каждой партии мы придумываем новый дизайн, согласовываем макет и отправляем тираж самолётом.";
```
- `sibir-jersey-front` / `work-13.jpg` / ХК «Сибирь» / «экипировка, лого клуба» / equipment / featured / blue / story: «Командные джерси для новосибирского клуба: лого, номера, фамилии.»
- `sibir-jersey-back` / `work-14.jpg` / ХК «Сибирь» / «номера и фамилии» / equipment / blue
- `rossiya-black` / `work-11.jpg` / «Россия» / «сувенирный тираж» / logo / ink
- `rossiya-folded` / `work-06.jpg` / «Россия» / «герб, триколор» / logo / featured / ink
- `kamchatka-volcano` / `work-39.jpg` / «Камчатка» / «фотопечать, серия» / photo / featured / green / story: KAMCHATKA_STORY
- `kamchatka-bear` / `work-03.jpg` / «Камчатка» / «фотопечать, медведь» / photo / green
- `encore-birthday` / `work-16.jpg` / Encore Fitness / «мерч для команды» / logo / ochre / story: «Постоянный клиент — печатаем мерч для команды уже много лет.»
- `zebra-print` / `work-17.jpg` / Частный заказ / «принт клиента» / client-print / red
- `concert-25` / `work-38.jpg` / Юбилейный концерт / «плотный принт к событию» / logo / featured / red

- [x] **Step 6: Тесты зелёные**

Run: `npm test`
Expected: PASS.

- [x] **Step 7: `docs/photo-attribution.md`**

Таблица всех 39 (колонки: №, файл, черновая атрибуция, статус). Черновые прочтения (по анализу сессии): work-01,02,04 «Камчатка» фотопечать; work-05 «Авангард» хоккей; work-07 Encore Fitness «I don't sweat…»; work-08 спортивная СПАРТА/PeWeTe; work-09,10 Encore (серая, зелёная); work-12 «Россия»; work-15 «Сибирь» спина; work-18–23 «Тут тебе ничего не светит!» и «В смысле — качаюсь?» (частные принты); work-24–32 женская серия с принтами («в смысле!?», «хочу, могу, не буду!», «Да, но нет», «Не для тебя свегус», искры) — частные принты; work-33,34 KRASIM PRO (стройка); work-35,36 Globalis; work-37 юбилейный принт спереди. Статус 9 публикационных — «подтверждён», остальных — «ждёт сверки владельцем по contact-sheet.jpg». Неподтверждённые в `works.ts` не добавлять (анти-цель спеки).

- [x] **Step 8: Commit**

`feat: фото-пайплайн и данные работ + vitest`

### Task 4: Чистая логика портфолио (TDD)

**Files:**
- Create: `lib/works.ts`, `hooks/useLightbox.ts`
- Test: `tests/lib-works.test.ts`, `tests/useLightbox.test.ts`

**Interfaces:**
- Consumes: `Work`, `WorkFilter` из `data/works.ts`.
- Produces (используют Task 8, 9):

```ts
// lib/works.ts
export type ChipId = "all" | WorkFilter;
export function buildChips(w: Work[]): { id: ChipId; label: string }[]; // «Все работы» всегда; чип метода — только если в w есть работы с этим filter
export function filterWorks(w: Work[], chip: ChipId): Work[];
export function nextVisibleCount(current: number, total: number, step?: number): number; // default 12, min(current+step,total)
// labels: photo=«Фотопечать», equipment=«Экипировка», logo=«Логотип», client-print=«Принты клиентов», all=«Все работы»
```
```ts
// hooks/useLightbox.ts — чистый редьюсер
export type LightboxState = { open: boolean; index: number }; // закрыто: {open:false,index:0}
export type LightboxAction =
  | { type: "open"; index: number }
  | { type: "close" }
  | { type: "next"; total: number }
  | { type: "prev"; total: number };
export function lightboxReducer(s: LightboxState, a: LightboxAction): LightboxState;
export function useLightbox(total: number): { state: LightboxState; open(i:number):void; close():void; next():void; prev():void };
```

- [x] **Step 1: Тесты `lib/works.ts` (падение)** — `buildChips` из одних photo-работ даёт ровно [all, photo]; `filterWorks` по `logo` возвращает только logo; `nextVisibleCount(0, 9)` → 9 (меньше шага), `nextVisibleCount(12, 30)` → 24, `nextVisibleCount(24, 30)` → 30.
- [x] **Step 2: Run `npm test`** — Expected: FAIL (модулей нет).
- [x] **Step 3: Реализовать `lib/works.ts`** по сигнатурам выше.
- [x] **Step 4: Тесты редьюсера (падение)** — open(2) → {open:true,index:2}; next при index=total-1 заворачивает в 0; prev при 0 — в total-1; next/prev при закрытом не меняют состояние; close → {open:false,index:0}.
- [x] **Step 5: Реализовать `hooks/useLightbox.ts`** (`useReducer` + колбэки; хук тонкий, вся логика в редьюсере).
- [x] **Step 6: Run `npm test`** — Expected: PASS (все файлы).
- [x] **Step 7: Commit** — `feat: чистая логика фильтров и лайтбокса`

### Task 5: Каркас — Header, Footer, Logo

**Files:**
- Modify: `components/Header.tsx` (переписать), `components/Footer.tsx` (переписать), `components/Logo.tsx` (перекрасить)

**Interfaces:**
- Consumes: `components/ThemeToggle.tsx` (Task 2).
- Produces: те же имена экспортов `Header`, `Footer`, `Logo` — используют все страницы.

- [x] **Step 1: Header** — липкий; слева `Logo` (знак currentColor, красный квадрат рядом — из мокапов) + «ПРУС МЕРЧ» (Oswald, letterspacing); навигация «Работы /works · О компании /about · Контакты /contacts» (`next/link`); телефон `+7 963 782-48-37` рамочной кнопкой (как в мокапе v2); CTA «Получить расчёт» → `/contacts`; `ThemeToggle`; мобильный гамбургер с меню (target 44px, закрытие по Esc). Активный пункт подчёркнут красным. Фон при скролле — `var(--paper)` с нижней линейкой 2px `var(--ink)`.
- [x] **Step 2: Footer** — лого+название; якорная навигация те же три; контакты (телефон, t0105@mail.ru, Москва, Пн–Пт 9:00–18:00); нижняя строка: «© 2026 Прус Мерч. Услуги оказывает ИП [ЗАГЛУШКА ФИО], ОГРНИП [ЗАГЛУШКА], ИНН [ЗАГЛУШКА]»; ссылка `/privacy`.
- [x] **Step 3: Logo** — монохромный `currentColor`, работает в `--ink` и `--red`.
- [x] **Step 4: Проверка** — `npm run dev`: хедер/футер в обеих темах, таб-навигация видит все ссылки, сборка `npm run build` зелёная.
- [x] **Step 5: Commit** — `feat: каркас хедер/футер в системе А+`

### Task 6: SampleCard, Hero, InkScale, StoryFeature

**Files:**
- Create: `components/SampleCard.tsx`, `components/InkScale.tsx`, `components/StoryFeature.tsx`
- Modify: `components/Hero.tsx` (переписать)

**Interfaces:**
- Consumes: `works` из `data/works.ts` (Task 3).
- Produces: `SampleCard({ work, height?, eager?, onClick? })` — изображение через `<picture>`: `<source type="image/webp" srcset="work-NN.webp">` + `<img src="work-NN.jpg" alt="{client}, {method}" loading={eager?'eager':'lazy'}>` (отступление от `next/image` в спеке §9: в режиме `unoptimized` он не даёт ничего поверх `<picture>`, а webp-дубль из §8 иначе не подключить); торец 6px цветом `--ink-{ink}`, подпись: `client` (жирно) + `method` (тише); `onClick` вешается на всю карточку (кнопка с `aria-label` = `client`). `InkScale({ single?: Ink })` — 5 полос (или одна во всю ширину). `StoryFeature({ work })` — рамка 1.5px, торец слева, kicker «История клиента», заголовок = `client`, текст = `story`, ссылка «Смотреть серию целиком» (на `/works`). Используют Task 8, 9, 10.

- [x] **Step 1: SampleCard** — по интерфейсу выше; alt = `client + method`; изображение `object-fit: cover`.
- [x] **Step 2: Hero** — grid 1.05fr/1fr: слева h1 «Корпоративный мерч под ключ» (Oswald 600, uppercase, clamp(2rem,5vw,3.25rem)), подзаголовок «Тиражи от 10 штук. Придумаем дизайн, напечатаем и привезём — от Калининграда до Камчатки. 20 лет печатаем для банков, клубов и фестивалей.», кнопки «Получить расчёт» (`/contacts`, красная) и «Смотреть работы» (`/works`, подчёркнутая), три строки доверия с красными квадратами: «20+ лет опыта», «Работаем по всей России», «Берёмся за нестандартное». Справа мозаика 2×2 из `works.filter(w => w.featured)` (первый — `eager`, остальные lazy). Одна анимация появления hero (`useScrollAnimation` уже есть; проверить `prefers-reduced-motion` в хуке, дополнить при отсутствии).
- [x] **Step 3: InkScale + StoryFeature** — по интерфейсам выше.
- [x] **Step 4: Проверка** — dev: мозаика показывает 4 featured, торцы и подписи на месте в обеих темах; `npm run build` зелёная.
- [x] **Step 5: Commit** — `feat: образцы, hero с мозаикой, шкала красок, история-якорь`

### Task 7: Контактная форма и /contacts (TDD)

**Files:**
- Create: `lib/form.ts`, `tests/lib-form.test.ts`, `app/contacts/page.tsx`
- Modify: `components/ContactForm.tsx` (переписать)

**Interfaces:**
- Produces:

```ts
// lib/form.ts
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/XXXXXXXX"; // заменить при регистрации
export type FormValues = { name: string; company: string; contact: string; task: string };
export type FormErrors = Partial<Record<"name" | "contact", string>>;
export function validateForm(v: FormValues): FormErrors; // name: пусто → «Укажите имя»; contact: пусто → «Укажите телефон или email»; контакт без «@» и без 10+ цифр → «Похоже, это не телефон и не email»
export function isFormspreeConfigured(): boolean; // false, пока endpoint содержит "XXXXXXXX"
```

- [x] **Step 1: Тесты `lib/form.ts` (падение)** — пустое имя и контакт → обе ошибки; `contact: "abc"` → ошибка формата; `contact: "a@b.ru"` и `" +7 963 782-48-37 "` → без ошибок; `isFormspreeConfigured()` → false при заглушке.
- [x] **Step 2: Run `npm test`** — Expected: FAIL.
- [x] **Step 3: Реализовать `lib/form.ts`.**
- [x] **Step 4: Run `npm test`** — Expected: PASS.
- [x] **Step 5: `ContactForm.tsx`** — поля из спеки (Имя*, Компания, Телефон или email*, Задача textarea с placeholder «Опишите задачу: тираж, сроки, пожелания»); ошибки инлайн под полями; состояния idle/loading/success/error; отправка: если `isFormspreeConfigured()` — `fetch(FORMSPREE_ENDPOINT, {method:'POST', headers:{Accept:'application/json'}, body: JSON.stringify(...)})`, иначе — demo-режим (имитация задержки 600мс, `console.log` payload, успех). Успех — инлайн-блок «Заявка отправлена. Ответим в течение рабочего дня.» и очистка формы. Кнопка «Отправить заявку» блокируется в loading.
- [x] **Step 6: `app/contacts/page.tsx`** — h1 «Контакты», metadata; слева форма, справа блок контактов (телефон, email, город, график) + полоса из 4 `SampleCard` над формой.
- [x] **Step 7: Проверка** — dev: пустая отправка показывает ошибки; demo-отправка показывает успех без сети; `npm run build` зелёная, `out/contacts/index.html` существует.
- [x] **Step 8: Commit** — `feat: форма расчёта с валидацией и страница контактов`

### Task 8: Главная — секции и сборка страницы

**Files:**
- Modify: `components/Services.tsx`, `components/WhyUs.tsx`, `components/HowWeWork.tsx` (переписать), `app/page.tsx` (собрать)
- Create: `components/WorksStrip.tsx`
- Delete: `components/UseCases.tsx`, `components/Cases.tsx`, `components/Clients.tsx`

**Interfaces:**
- Consumes: `SampleCard`, `InkScale`, `StoryFeature`, `ContactForm`-CTA (ссылка, не форма), `works`, Header/Footer/Logo.

- [x] **Step 1: Services** — 8 категорий спеки (Футболки / Толстовки и худи / Спортивная одежда / Кружки и посуда / Шоперы и текстиль / Блокноты и полиграфия / Ручки и сувениры / Нестандартные заказы), строгая сетка 4×2→2×4→1, иконки lucide, без фото; строка под сеткой: «Не нашли нужное? Найдём и организуем производство любого сувенира под вашу задачу.»
- [x] **Step 2: WorksStrip** — h2 «Печать на футболках» (Oswald uppercase) + подпись «живые заказы из производства»; первые 6 `works.slice(0, 6)` как `SampleCard` + плитка «Смотреть все работы» → `/works` (пунктирная рамка, как в мокапе).
- [x] **Step 3: WhyUs** — асимметрично: первый блок «20+ лет» на 2 колонки с крупной цифрой и текстом «Работали с Центробанком РФ, крупными банками и страховыми компаниями»; остальные 4 — «Помогаем с макетом», «Нестандартные задачи», «Быстро и в срок» (срочные от 1 дня), «Доставка по России». Не одинаковые карточки, без теней и подъёма.
- [x] **Step 4: HowWeWork** — 4 шага спеки (Заявка / Обсуждение и макет / Производство / Доставка) с линией-коннектором, вертикально на мобильном.
- [x] **Step 5: Собрать `app/page.tsx`** — Header; Hero; InkScale; Services; WorksStrip; StoryFeature (Камчатка); WhyUs; HowWeWork; CTA-блок (h2 «Расскажите о задаче», кнопка «Получить расчёт» → `/contacts`); Footer. Удалить UseCases/Cases/Clients.
- [x] **Step 6: Проверка** — `npm run build`; grep заглушек: `grep -RIn "Клиент " app components` — пусто; dev-просмотр на 375px: колонки складываются, ничего не вылезает.
- [x] **Step 7: Commit** — `feat: главная в системе А+ из реальных работ`

### Task 9: /works — галерея и лайтбокс

**Files:**
- Create: `app/works/page.tsx`, `components/WorksGallery.tsx`, `components/Lightbox.tsx`

**Interfaces:**
- Consumes: `works`, `buildChips`, `filterWorks`, `nextVisibleCount`, `useLightbox`, `SampleCard`.

- [x] **Step 1: WorksGallery** (client) — h1 «Работы» + счётчик `${works.length} фотографий реальных заказов`; чипы из `buildChips(works)` (активный — `--ink` фон), сетка 4→2→1 колонки из `filterWorks`; «Показать ещё (N)» пока `visible < filtered.length` (пунктирная плитка). Сброс `visible` при смене чипа.
- [x] **Step 2: Lightbox** — открывается кликом по `SampleCard` (index в отфильтрованном списке); `role="dialog" aria-modal="true"`, фокус-ловушка (первый фокус — кнопка закрытия, Tab не выпускает), Esc/клик в фон — закрыть, ←/→ — prev/next; контент: фото крупно (соседний `<img>`-превью не нужен), `client`, `method`, `story` если есть; стрелочная навигация кнопками с `aria-label`. Блокировка скролла body пока открыт.
- [x] **Step 3: `app/works/page.tsx`** — metadata («Работы»), Header/Footer; порядок по спеке §6: h1+счётчик и история-якорь — `StoryFeature` с камчатской работой над галереей (`StoryFeature` рендерит свой заголовок, не дублировать h1); внизу CTA «Хочу так же» → кнопка «Получить расчёт» на `/contacts`.
- [x] **Step 4: Проверка** — dev: чипы фильтруют, «Показать ещё» исчезает на конце; клавиатурный прогон: Tab до карточки, Enter — лайтбокс, ←/→ листают с заворотом, Esc закрывает, фокус возвращается; `npm run build`, `out/works/index.html` существует.
- [x] **Step 5: Commit** — `feat: страница работ с фильтрами и лайтбоксом`

### Task 10: /about и /privacy

**Files:**
- Create: `app/about/page.tsx`
- Modify: `app/privacy/page.tsx` (переписать под систему)

**Interfaces:**
- Consumes: `InkScale` (single), `SampleCard`, Header/Footer.

- [x] **Step 1: /about** — h1 «О компании»; разделы спеки: «Кто мы» (20 лет, семейное производство, банки/страховые/ЦБ РФ), «Приходят с идеей — уходят с тиражом» (помощь с макетом, кейс Камчатки в двух предложениях), «Нестандартные задачи» (матрёшки ручной росписи, лото, пошив шоперов), «Цифры» (20+ лет, тиражи от 10 штук, срочные от 1 дня); `InkScale single="red"`, 2–3 `SampleCard` как доказательства.
- [x] **Step 2: /privacy** — короткая политика для ИП с реквизитами-заглушками `[ЗАГЛУШКА]`, metadata.
- [x] **Step 3: Проверка** — `npm run build`; `out/about/index.html`, `out/privacy/index.html` существуют; обе страницы в обеих темах.
- [x] **Step 4: Commit** — `feat: о компании и политика`

### Task 11: Приёмка по §10 спеки

**Files:**
- Modify: по результатам проверок (ожидается точечная правка контраста кнопки)

- [x] **Step 1: Контраст инструментально** — посчитать контраст текста кнопок/ссылок в обеих темах (скриптом по токенам): белый на `#D9341B` ≈ 3.9:1 — для мелкого текста < 4.5:1 недопустимо: кнопки с белым текстом перевести на 18px/600 (large text) либо затемнить `--red` до `#C22F18` в светлой теме; `#FF6A50` на `#17171A` проверить ≥ 4.5:1. Внести правку, зафиксировать значения в `globals.scss`.
- [x] **Step 2: Грепы дисциплины** — `grep -RInE '#[0-9A-Fa-f]{3,8}' app components` (кроме `globals.scss`) — пусто; `grep -RIn "localStorage\|sessionStorage" app components lib hooks data` — пусто; `grep -RIn "Клиент \|lorem\|→" app components` — пусто.
- [x] **Step 3: Ручной чек-лист** — на `npm run dev` и собранном `out/` (python http.server): обе темы, переключение без перезагрузки; `prefers-reduced-motion` (эмуляция) убирает анимацию; 375px все страницы; таб-прогон по всем страницам (focus-visible виден, лайтбокс ловит фокус); у каждого изображения непустой alt; одна h1 на страницу.
- [x] **Step 4: Финальная сборка** — `npm run build && npm test`; `ls out/index.html out/works/index.html out/about/index.html out/contacts/index.html out/privacy/index.html` — все существуют; картинки `public/works` попадают в `out/works/`.
- [x] **Step 5: Commit** — `chore: приёмка — контраст, a11y, финальная сборка`
