export const DEVICES = [
  {
    id: 'd1',
    title: 'Apple iPhone 16 Pro',
    category: 'Телефон',
    price: 54999,
    inStock: true,
    addedAt: '2024-09-20',
    image: './assets/img/phone.jpg',
    imageAlt: 'Смартфон Apple iPhone 16 Pro — вигляд спереду та ззаду',
    specs: '6.3" OLED 120 Гц, A18 Pro, 256 ГБ, камера 48 Мп (2024).',
    summary:
      'Флагманський смартфон із титановою рамкою Grade 5, сенсорною кнопкою Camera Control, записом відео 4K 120 к/с та автономністю до 27 годин відтворення відео.',
    manufacturer: 'Apple Inc.',
    specsList: [
      ['Виробник', 'Apple Inc.'],
      ['Дисплей', '6.3" Super Retina XDR OLED, 2622 × 1206 пікселів, ProMotion 120 Гц'],
      ['Процесор', 'Apple A18 Pro (6 ядер CPU, 6 ядер GPU, 16-ядерний Neural Engine)'],
      ['Основна камера', '48 Мп Fusion + 48 Мп надширококутна + 12 Мп телефото (5x зум)'],
      ['Операційна система', 'iOS 18'],
      ['Інтерфейси', 'USB-C (USB 3 до 10 Гбіт/с), Wi-Fi 7, Bluetooth 5.3, NFC']
    ],
    variants: [
      { modification: 'iPhone 16 Pro 128 GB', feature: '128 ГБ, 8 ГБ ОЗП, титановий корпус', price: 49999 },
      { modification: 'iPhone 16 Pro 256 GB', feature: '256 ГБ, 8 ГБ ОЗП, запис ProRes 4K', price: 54999 },
      { modification: 'iPhone 16 Pro 512 GB', feature: '512 ГБ, 8 ГБ ОЗП, титановий корпус', price: 64999 },
      { modification: 'iPhone 16 Pro 1 TB', feature: '1 ТБ, 8 ГБ ОЗП, максимальна конфігурація', price: 74999 }
    ]
  },
  {
    id: 'd2',
    title: 'Apple MacBook Air 13 M3',
    category: 'Ноутбук',
    price: 49500,
    inStock: true,
    addedAt: '2024-03-08',
    image: './assets/img/laptop.jpg',
    imageAlt: 'Ноутбук Apple MacBook Air 13 M3 з відкритим дисплеєм',
    specs: '13.6" Liquid Retina, 16 ГБ ОЗП, SSD 512 ГБ, 1.24 кг (2024).',
    summary:
      'Тонкий безшумний ультрабук без активного охолодження на базі 3-нм чипа Apple M3 для програмування та роботи в дорозі.',
    manufacturer: 'Apple Inc.',
    specsList: [
      ['Виробник', 'Apple Inc.'],
      ['Дисплей', '13.6" Liquid Retina IPS, 2560 × 1664 пікселів, 500 ніт'],
      ['Процесор', 'Apple M3 (8 ядер CPU, 10 ядер GPU, 16-ядерний Neural Engine)'],
      ['Автономність', 'До 18 годин роботи від акумулятора 52.6 Вт·год'],
      ['Вага та товщина', '1.24 кг, 11.3 мм']
    ],
    variants: [
      { modification: 'MacBook Air 13 M3 8/256 GB', feature: '8 ГБ ОЗП, SSD 256 ГБ, GPU 8 ядер', price: 42999 },
      { modification: 'MacBook Air 13 M3 16/512 GB', feature: '16 ГБ ОЗП, SSD 512 ГБ, GPU 10 ядер', price: 49500 },
      { modification: 'MacBook Air 13 M3 24/1 TB', feature: '24 ГБ ОЗП, SSD 1 ТБ, GPU 10 ядер', price: 61999 }
    ]
  },
  {
    id: 'd3',
    title: 'Sony WH-1000XM5',
    category: 'Навушники',
    price: 13999,
    inStock: true,
    addedAt: '2023-05-15',
    image: './assets/img/headphones.jpg',
    imageAlt: 'Бездротові навушники Sony WH-1000XM5 чорного кольору',
    specs: 'Bluetooth 5.2, LDAC, ANC, до 30 год роботи (2022).',
    summary:
      'Повнорозмірні навушники з інтелектуальним шумозаглушенням на базі двох процесорів.',
    manufacturer: 'Sony Corporation',
    specsList: [
      ['Виробник', 'Sony Corporation'],
      ['Тип конструкції', 'Повнорозмірні закриті, амбушури з м’якої екошкіри'],
      ['Шумозаглушення', 'Активне ANC (8 мікрофонів, процесори V1 + QN1)'],
      ['Кодеки та зв’язок', 'Bluetooth 5.2, SBC, AAC, LDAC, Multipoint'],
      ['Автономність', 'До 30 годин із ANC, швидка зарядка USB-PD (3 хв = 3 год)']
    ],
    variants: [
      { modification: 'Sony WH-1000XM5 Black', feature: 'Чорний матовий корпус, чохол у комплекті', price: 13999 },
      { modification: 'Sony WH-1000XM5 Silver', feature: 'Сріблястий корпус, чохол у комплекті', price: 14299 }
    ]
  },
  {
    id: 'd4',
    title: 'Garmin Venu 3',
    category: 'Смарт-годинник',
    price: 18499,
    inStock: false,
    addedAt: '2024-01-19',
    image: './assets/img/watch.jpg',
    imageAlt: 'Смарт-годинник Garmin Venu 3 із круглим AMOLED-дисплеєм',
    specs: '1.4" AMOLED, GPS, пульсоксиметр, до 14 днів автономності (2023).',
    summary:
      'Спортивний смарт-годинник із вбудованим мікрофоном, розширеним аналізом сну, пульсоксиметром та підтримкою понад 30 спортивних профілів.',
    manufacturer: 'Garmin Ltd.',
    specsList: [
      ['Виробник', 'Garmin Ltd.'],
      ['Дисплей', '1.4" AMOLED, 454 × 454 пікселів, Corning Gorilla Glass 3'],
      ['Навігація', 'GPS, GLONASS, Galileo'],
      ['Водозахист', '5 ATM (плавання в басейні)'],
      ['Автономність', 'До 14 днів у режимі смарт-годинника']
    ],
    variants: [
      { modification: 'Garmin Venu 3S (41 мм)', feature: 'Компактний корпус 41 мм, ремінець 18 мм', price: 17999 },
      { modification: 'Garmin Venu 3 (45 мм)', feature: 'Стандартний корпус 45 мм, ремінець 22 мм', price: 18499 }
    ]
  },
  {
    id: 'd5',
    title: 'Samsung Galaxy Tab S9',
    category: 'Планшет',
    price: 32999,
    inStock: true,
    addedAt: '2023-08-11',
    image: './assets/img/tablet.jpg',
    imageAlt: 'Планшет Samsung Galaxy Tab S9 зі стилусом S Pen',
    specs: '11" Dynamic AMOLED 2X, Snapdragon 8 Gen 2, IP68, S Pen (2023).',
    summary:
      'Захищений від води та пилу за стандартом IP68 планшет зі стилусом S Pen у комплекті та чотирма динаміками AKG.',
    manufacturer: 'Samsung Electronics',
    specsList: [
      ['Виробник', 'Samsung Electronics'],
      ['Дисплей', '11" Dynamic AMOLED 2X, 2560 × 1600 пікселів, 120 Гц, HDR10+'],
      ['Процесор', 'Qualcomm Snapdragon 8 Gen 2 for Galaxy'],
      ['Захист корпусу', 'IP68 (планшет і стилус S Pen)'],
      ['Акумулятор', '8400 мА·год, швидка зарядка 45 Вт']
    ],
    variants: [
      { modification: 'Galaxy Tab S9 Wi-Fi 8/128 GB', feature: 'Wi-Fi 6E, 8 ГБ ОЗП, 128 ГБ + microSD', price: 29999 },
      { modification: 'Galaxy Tab S9 Wi-Fi 12/256 GB', feature: 'Wi-Fi 6E, 12 ГБ ОЗП, 256 ГБ + microSD', price: 32999 },
      { modification: 'Galaxy Tab S9 5G 12/256 GB', feature: 'Модуль 5G + eSIM, 12 ГБ ОЗП, 256 ГБ', price: 37999 }
    ]
  },
  {
    id: 'd6',
    title: 'JBL Charge 5',
    category: 'Акустика',
    price: 6499,
    inStock: true,
    addedAt: '2022-04-12',
    image: './assets/img/speaker.jpg',
    imageAlt: 'Портативна Bluetooth-колонка JBL Charge 5',
    specs: '40 Вт RMS, IP67, Bluetooth 5.1, функція Powerbank (2021).',
    summary:
      'Портативна акустика з пасивними випромінювачами, захистом від води IP67 та вбудованим повербанком на 7500 мА·год.',
    manufacturer: 'Harman International (JBL)',
    specsList: [
      ['Виробник', 'JBL / Harman'],
      ['Потужність', '30 Вт НЧ-динамік + 10 Вт ВЧ-твітер (40 Вт RMS)'],
      ['Захист корпусу', 'IP67 (повний захист від пилу та занурення у воду)'],
      ['Акумулятор', '7500 мА·год, до 20 годин відтворення, USB-A вихід Powerbank']
    ],
    variants: [
      { modification: 'JBL Charge 5 Black', feature: 'Класичний чорний корпус, Bluetooth 5.1', price: 6499 },
      { modification: 'JBL Charge 5 Wi-Fi', feature: 'Підтримка Wi-Fi 6, AirPlay, Chromecast, Dolby Atmos', price: 8999 }
    ]
  },
  {
    id: 'd7',
    title: 'Samsung Galaxy S25 Ultra Titanium Black Enterprise Edition 512 GB',
    category: 'Телефон',
    price: 63999,
    inStock: true,
    addedAt: '2025-02-07',
    image: './assets/img/phone.jpg',
    imageAlt: 'Флагманський смартфон Samsung Galaxy S25 Ultra із титановою рамкою та стилусом',
    specs: '6.9" QHD+ Dynamic AMOLED 2X 120 Гц, Snapdragon 8 Elite, 200 Мп.',
    summary:
      'Смартфон із вбудованим стилусом S Pen, антивідблисковим склом Corning Gorilla Armor 2, перископічним зумом 5x та розширеними функціями Galaxy AI для роботи з документами й кодом.',
    manufacturer: 'Samsung Electronics',
    specsList: [
      ['Виробник', 'Samsung Electronics'],
      ['Дисплей', '6.9" Dynamic AMOLED 2X, 3120 × 1440 пікселів, 1–120 Гц'],
      ['Процесор', 'Snapdragon 8 Elite for Galaxy (3 нм)'],
      ['Камери', '200 Мп основна + 50 Мп ультраширока + 50 Мп перископ 5x + 10 Мп 3x'],
      ['Особливості', 'Вбудований S Pen, титанова рамка, захист IP68']
    ],
    variants: [
      { modification: 'Galaxy S25 Ultra 12/256 GB', feature: '12 ГБ ОЗП, 256 ГБ UFS 4.0', price: 55999 },
      { modification: 'Galaxy S25 Ultra 12/512 GB', feature: '12 ГБ ОЗП, 512 ГБ UFS 4.0', price: 59999 },
      { modification: 'Galaxy S25 Ultra Enterprise 512 GB', feature: 'Розширена гарантія Knox Suite, 512 ГБ', price: 63999 }
    ]
  },
  {
    id: 'd8',
    title: 'ASUS Zenbook 14 OLED UX3405',
    category: 'Ноутбук',
    price: 44999,
    inStock: true,
    addedAt: '2024-06-14',
    image: './assets/img/laptop.jpg',
    imageAlt: 'Ультрабук ASUS Zenbook 14 OLED у металевому корпусі',
    specs: '14" 3K OLED 120 Гц, Intel Core Ultra 7 155H, 16 ГБ, SSD 1 ТБ.',
    summary:
      'Компактний металевий ноутбук вагою 1.2 кг із контрастним OLED-екраном 120 Гц і ємним акумулятором 75 Вт·год.',
    manufacturer: 'ASUSTeK Computer Inc.',
    specsList: [
      ['Виробник', 'ASUS'],
      ['Дисплей', '14" ASUS Lumina OLED, 2880 × 1800 пікселів, 120 Гц, 100% DCI-P3'],
      ['Процесор', 'Intel Core Ultra 7 155H (16 ядер, NPU Intel AI Boost)'],
      ['Порти', '2 × Thunderbolt 4, USB 3.2 Gen 1 Type-A, HDMI 2.1, аудіороз’єм 3.5 мм'],
      ['Акумулятор та вага', '75 Вт·год, вага 1.20 кг']
    ],
    variants: [
      { modification: 'Zenbook 14 OLED Ultra 5 / 16 / 512', feature: 'Core Ultra 5 125H, 16 ГБ ОЗП, SSD 512 ГБ', price: 38999 },
      { modification: 'Zenbook 14 OLED Ultra 7 / 16 / 1TB', feature: 'Core Ultra 7 155H, 16 ГБ ОЗП, SSD 1 ТБ', price: 44999 }
    ]
  },
  {
      id: 'd9',
      title: 'Європейський хаб Satechi USB-C Multiport V2',
      category: 'Акустика',
      price: 3499,
      inStock: true,
      addedAt: '2024-07-10',
      image: './assets/img/speaker.jpg',
      imageAlt: 'Алюмінієвий USB-C адаптер Satechi Multiport V2',
      specs: 'USB-C PD 100 Вт, HDMI 4K 60 Гц, Gigabit Ethernet, кардрідер SD.',
      summary:
        'Багатопортовий алюмінієвий адаптер для ноутбуків із підтримкою наскрізної зарядки Power Delivery до 100 Вт та виведення зображення 4K 60 Гц.',
      manufacturer: 'Satechi',
      specsList: [
        ['Виробник', 'Satechi'],
        ['Відеовихід', 'HDMI 2.0 до 4K 60 Гц'],
        ['Живлення', 'USB-C Power Delivery до 100 Вт'],
        ['Мережа та карти', 'RJ45 Gigabit Ethernet, SD / microSD UHS-I']
      ],
      variants: [
        { modification: 'Satechi Multiport V2 Space Gray', feature: 'Колір Space Gray, кабель 15 см', price: 3499 },
        { modification: 'Satechi Multiport V2 Silver', feature: 'Колір Silver, кабель 15 см', price: 3499 }
      ]
    },
    {
      id: 'd10',
      title: 'Ігрова портативна консоль ASUS ROG Ally X',
      category: 'Планшет',
      price: 44999,
      inStock: true,
      addedAt: '2024-08-22',
      image: './assets/img/tablet.jpg',
      imageAlt: 'Портативна ігрова консоль ASUS ROG Ally X чорного кольору',
      specs: '7" Full HD IPS 120 Гц, AMD Ryzen Z1 Extreme, 24 ГБ ОЗП, SSD 1 ТБ.',
      summary:
        'Портативна ігрова система на Windows 11 зі збільшеним акумулятором 80 Вт·год, 24 ГБ швидкої пам’яті LPDDR5X та двома портами USB-C.',
      manufacturer: 'ASUSTeK Computer Inc.',
      specsList: [
        ['Виробник', 'ASUS'],
        ['Дисплей', '7" IPS сенсорний, 1920 × 1080, 120 Гц, FreeSync Premium'],
        ['Процесор', 'AMD Ryzen Z1 Extreme (8 ядер Zen 4, графіка RDNA 3)'],
        ['Пам’ять', '24 ГБ LPDDR5X-7500, SSD M.2 2280 1 ТБ'],
        ['Акумулятор', '80 Вт·год, зарядка 65 Вт USB-C']
      ],
      variants: [
        { modification: 'ASUS ROG Ally X 24/1TB', feature: '24 ГБ ОЗП, SSD 1 ТБ, акумулятор 80 Вт·год', price: 44999 }
      ]
    },
    {
      id: 'd11',
      title: 'Їжачок-маячок Apple AirTag 4-Pack',
      category: 'Смарт-годинник',
      price: 4799,
      inStock: true,
      addedAt: '2023-11-05',
      image: './assets/img/watch.jpg',
      imageAlt: 'Комплект із чотирьох пошукових трекерів Apple AirTag',
      specs: 'Чип Apple U1 Ultra Wideband, Bluetooth LE, захист IP67, батарея CR2032.',
      summary:
        'Комплект із чотирьох компактних трекерів для пошуку ключів, рюкзака та багажу через мережу «Локатор» із функцією точного наведення.',
      manufacturer: 'Apple Inc.',
      specsList: [
        ['Виробник', 'Apple Inc.'],
        ['Бездротовий зв’язок', 'Bluetooth LE, чип надширокосмугового зв’язку U1, NFC'],
        ['Захист корпусу', 'IP67 (до 30 хв на глибині до 1 м)'],
        ['Живлення', 'Змінна батарейка CR2032 (до 1 року роботи)']
      ],
      variants: [
        { modification: 'Apple AirTag 1-Pack', feature: '1 трекер у комплекті', price: 1399 },
        { modification: 'Apple AirTag 4-Pack', feature: 'Комплект із 4 трекерів', price: 4799 }
      ]
    },
    {
      id: 'd12',
      title: 'Ґаджет-перекладач Timekettle WT2 Edge',
      category: 'Навушники',
      price: 11999,
      inStock: false,
      addedAt: '2024-05-18',
      image: './assets/img/headphones.jpg',
      imageAlt: 'Навушники-перекладачі у реальному часі Timekettle WT2 Edge',
      specs: 'Двосторонній синхронний переклад 40 мов, шумозаглушення ENC, Bluetooth 5.0.',
      summary:
        'Розумні навушники-перекладачі для живого спілкування без пауз із підтримкою 40 мов та офлайн-пакетів.',
      manufacturer: 'Timekettle Technologies',
      specsList: [
        ['Виробник', 'Timekettle'],
        ['Підтримка мов', '40 мов та 93 акценти онлайн, 13 мовних пар офлайн'],
        ['Режими роботи', 'Синхронний, дотик, динамік, прослуховування'],
        ['Автономність', 'До 3 годин безперервного перекладу + 12 годин із кейсом']
      ],
      variants: [
        { modification: 'Timekettle WT2 Edge Online', feature: 'Базова версія з онлайн-перекладом', price: 11999 },
        { modification: 'Timekettle WT2 Edge Offline', feature: 'З попередньо завантаженими офлайн-пакетами', price: 13999 }
      ]
    }
];