# TechCatalog — Каталог гаджетів та техніки (Варіант № 9)

Інформаційно-довідковий вебзастосунок каталогу сучасних гаджетів та електроніки, виконаний у межах курсу **«Клієнтські технології Web-програмування»** (студентка групи ІН-42 Олейнікова Ангеліна).

## Лабораторна робота № 12: Завершення переведення проєкту на TypeScript

У межах ЛР № 12 завершено повний перехід клієнтської кодової бази на **TypeScript (`7.0.2`)** у найсуворішому режимі компілятора (`strict: true`, `noUncheckedIndexedAccess: true`, `erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`, `noEmitOnError: true`, без `allowJs` та `checkJs`).

### Особливості реалізації Варіанта № 9 («Гаджети та техніка»)
* **Типізований DOM-рендер:** усі елементи інтерфейсу отримуються через функцію `requireElement(selector, Type, root)` із перевіркою `instanceof` під час виконання; клонування шаблонів карток виконується через `document.importNode`, а ціна виводиться в елементі `<data>` (`HTMLDataElement`).
* **Делегування подій та обмеження порівняння:** дія в картці `compare` (поряд із `favorite` та `toggle-description`) перевіряється функцією-предикатом `isCardAction`, обробляється у вичерпному `switch` із перевіркою `never` і обмежує вибір **не більше ніж 3 пристроями**.
* **Валідація та нормалізація форм:** у формі відгуку номер телефону автоматично нормалізується (видалення пробілів і дефісів) перед перевіркою шаблону; функція `formDataToItem` повертає розрізнюване об'єднання `ParseResult` (`ok: true` / `ok: false`).

### Структура проєкту

```text
Lab1/
├── index.html                 # Головна сторінка каталогу з фільтрацією, сортуванням і статистикою
├── details.html               # Сторінка деталей пристрою, модифікацій (<data>) та форми відгуку
├── about.html                 # Сторінка опису проєкту та предметної області
├── admin.html                 # Сторінка адміністрування та додавання нових позицій
├── admin-edit.html            # Сторінка редагування наявної позиції за параметром ?id=
├── css/                       # Стилі застосунку
├── docs/
│   └── model.md               # Словник предметної області та типізованої моделі даних
├── src/                       # Повністю типізований вихідний код TypeScript (23 модулі, без .js)
│   ├── types/
│   │   ├── gadget.ts          # DEVICE_TYPES, DeviceType, Gadget, Variant, NewGadget, GadgetPreview
│   │   ├── filter-state.ts    # FilterState, SortKey, SORT_KEYS, DEFAULT_STATE
│   │   └── validation.ts      # ValidationContext, Validator, ValidationRules
│   ├── guards.ts              # Функції-перевірки isDeviceType, isCategoryFilter, isSortKey
│   ├── form-values.ts         # Безпечне зчитування FormData: readText, parseOptionalNumber
│   ├── form-fields.ts         # Об'єднання FormField, isFormField, getFields, getNamedField
│   ├── dom.ts                 # Типізований пошук елементів requireElement<T>
│   ├── data.ts                # Масив даних каталогу DEVICES: readonly Gadget[]
│   ├── format.ts              # Форматування цін, дат, локалізація множини, assertNever
│   ├── collection.ts          # Чисті функції фільтрації, сортування, статистики та lookupItem
│   ├── debounce.ts            # Узагальнена функція затримки виклику debounce<Args>
│   ├── validators.ts          # Чисті валідатори та правила FEEDBACK_RULES і ADMIN_RULES
│   ├── highlight.ts           # Підсвічування збігів пошуку createHighlightedText
│   ├── card.ts                # Типізоване створення картки пристрою createCard
│   ├── catalog.ts             # Рендер списку каталогу та порожнього стану
│   ├── stats.ts               # Рендер панелі статистики та розподілу за категоріями
│   ├── actions.ts             # Делегована обробка дій у картках (favorite, toggle-description, compare)
│   ├── filters.ts             # Формування стану фільтрів readFilterState(data: FormData)
│   ├── details.ts             # Рендер сторінки деталей та стану «Позицію не знайдено»
│   ├── messages.ts            # Типізовані повідомлення нативної валідації ValidityState
│   ├── form-validation.ts     # Валідація полів і форм із картою правил ReadonlyMap
│   ├── form-data.ts           # Перетворення FormData в модель (ParseResult) та fillForm
│   ├── main.ts                # Точка входу головної сторінки каталогу
│   ├── details-page.ts        # Точка входу сторінки деталей
│   ├── feedback.ts            # Точка входу форми відгуку з нормалізацією телефону
│   ├── admin-page.ts          # Точка входу сторінки додавання позиції
│   └── admin-edit-page.ts     # Точка входу сторінки редагування позиції
├── js/                        # Згенеровані компілятором ES-модулі та карти коду (.js.map)
├── package.json               # Конфігурація npm-проєкту та скрипти збирання
└── tsconfig.json              # Фінальна сувора конфігурація компілятора TypeScript