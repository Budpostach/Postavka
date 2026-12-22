const GOOGLE_FORM_CATALOG = Object.assign({
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSezv8bDo25NNwaiJG61_NbVcL-v-tF2sZG2RBbT69QlIitIRw/formResponse',
  fields: {
    name: 'entry.379256972',
    email: 'entry.397614626',
    phone: 'entry.41542907',
    message: 'entry.1553886599'
  }
}, window.POSTAVKA_GOOGLE_FORM || {});

const CATEGORY_TREE = {
  all: {
    label: 'Усі позиції',
    title: 'Каталог продукції з Китаю — Postavka',
    h1: 'Каталог продукції з Китаю',
    intro: 'Прямі поставки оптичного волокна FiberHome, літій-іонних акумуляторів EVE та промислових металів напряму від виробників в Україну.',
    breadcrumb: 'Усі позиції'
  },
  fiber: {
    label: 'Оптоволокно',
    title: 'Каталог оптоволокна FiberHome — Postavka',
    h1: 'Каталог оптоволокна з Китаю',
    intro: 'Оптичне волокно FiberHome напряму від виробника для телеком-операторів, FTTH-мереж, дата-центрів і виробництва кабелю — постачання котушками авіа- та морськими партіями в Україну.',
    breadcrumb: 'Оптоволокно',
    subcategories: {
      all: 'Усі типи волокна',
      smf: 'Одномодове (SMF)',
      mmf: 'Багатомодове (MMF)',
      multicore: 'Багатожильне (Multi-Core)'
    }
  },
  batteries: {
    label: 'Акумулятори',
    title: 'Акумулятори EVE Grade A — Postavka',
    h1: 'Акумулятори EVE Energy (Grade A)',
    intro: 'Літій-іонні циліндричні акумулятори EVE 18650 та 21700 у наявності та під замовлення — Grade A елементи з перевірених партій.',
    breadcrumb: 'Акумулятори',
    subcategories: {
      all: 'Усі акумулятори',
      eve: 'Акумулятори EVE'
    }
  },
  metals: {
    label: 'Промислові метали',
    title: 'Промислові метали та свинець — Postavka',
    h1: 'Промислові метали та сплави',
    intro: 'Високоякісний свинцевий дріб та сировина для акумуляторного виробництва і промисловості від надійних заводів Китаю.',
    breadcrumb: 'Промислові метали',
    subcategories: {
      all: 'Усі метали',
      lead: 'Свинець та сплави'
    }
  }
};

const PRODUCTS = [
  {
    id: 'fh-g654e',
    sku: 'FH-G654E',
    image: '/public/images/products/fiber_g654e_spool_1796223204389.jpg',
    images: ['/public/images/products/fiber_g654e_spool_1796223204389.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.654.E (наднизьке згасання)',
    shortSpec: 'Магістральне · від 1,274 ₴/км ($28/км) · 400G/800G',
    description: 'Магістральне одномодове волокно FiberHome G.654.E з наднизьким загасанням та збільшеною ефективною площею (~125 мкм²). Мінімізує нелінійні ефекти, підвищує OSNR і подовжує безретрансляційну дальність для ліній 400G/800G та ЦОД.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    popularRank: 1,
    specs: [
      ['Стандарт', 'ITU-T G.654.E'],
      ['Згасання при 1550 нм', '≤ 0.17 дБ/км'],
      ['Ефективна площа (Aeff)', '~125 мкм²'],
      ['Застосування', 'Магістралі 400G/800G, міжрегіональні мережі, ЦОД'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om5',
    sku: 'FH-OM5-MMF',
    image: '/public/images/products/fiber_om5_spool_1796223204992.jpg',
    images: ['/public/images/products/fiber_om5_spool_1796223204992.jpg'],
    category: 'fiber',
    subcategory: 'mmf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM5 (A1-OM5 MMF широкосмугове)',
    shortSpec: 'Широкосмугове MMF · від 1,274 ₴/км ($28/км) · SWDM 850–950 нм',
    description: 'Широкосмугове багатомодове волокно FiberHome OM5, оптимізоване для технології короткохвильового спектрального мультиплексування (SWDM) у діапазоні 850–950 нм. Дозволяє передавати кілька каналів одним волокном і знижувати вартість СКС.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    popularRank: 2,
    specs: [
      ['Стандарт', 'A1-OM5 MMF (Wideband Multimode)'],
      ['Робочий діапазон EMB', '850 – 950 нм (SWDM)'],
      ['Швидкість передачі', '100G / 400G / 800G'],
      ['Застосування', 'Гіпермасштабні дата-центри, AI-кластери, СКС'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om4pro',
    sku: 'FH-OM4PRO',
    image: '/public/images/products/fiber_om4_spool_1796223205349.jpg',
    images: ['/public/images/products/fiber_om4_spool_1796223205349.jpg'],
    category: 'fiber',
    subcategory: 'mmf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM4 PRO (A1-OM4 PRO MMF)',
    shortSpec: 'Багатомодове OM4 PRO · від 1,274 ₴/км ($28/км) · 100G/400G',
    description: 'Високопродуктивне багатомодове оптичне волокно FiberHome серії OM4 PRO для коротких і середніх високошвидкісних магістралей у дата-центрах та корпоративних мережах.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    popularRank: 3,
    specs: [
      ['Стандарт', 'A1-OM4 PRO MMF'],
      ['Робоча довжина хвилі', '850 / 1300 нм'],
      ['Пропускна здатність', '10G / 40G / 100G / 400G'],
      ['Застосування', 'Дата-центри, кроси, магістралі будівель'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a2',
    sku: 'FH-G657A2',
    image: '/public/images/products/fiber_g657a2_spool_1796223206257.jpg',
    images: ['/public/images/products/fiber_g657a2_spool_1796223206257.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.657.A2 (стійке до вигинів)',
    shortSpec: 'Одномодове G.657.A2 · 50.4км / 60.4км · від 1,242 ₴/км ($27.3/км)',
    description: 'Одномодове оптичне волокно FiberHome G.657.A2. Котушки 50.4 км та 60.4 км з цінами від $27.3/км (1,242 ₴/км) до $28.3/км (1,288 ₴/км) залежно від обсягу закупівлі.',
    price: 1242,
    wholesaleNote: 'Від $27.3/км (1,242 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    popularRank: 4,
    specs: [
      ['Стандарт', 'ITU-T G.657.A2 (Single mode)'],
      ['Котушка 60.4 км (опт)', '$27.8 – $28.3 / км (1,265 – 1,288 ₴/км) · 50k–200k км/міс'],
      ['Котушка 50.4 км (опт)', '$27.3 – $28.1 / км (1,242 – 1,279 ₴/км) · 50k–150k км/міс'],
      ['Умови', 'Можливість комбінування брендів в одному замовленні'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a1-165',
    sku: 'FH-G657A1-165',
    image: '/public/images/products/fiber_g657a1_spool_1796223206552.jpg',
    images: ['/public/images/products/fiber_g657a1_spool_1796223206552.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome 165µm G.657.A1 (зменшений діаметр)',
    shortSpec: 'Покриття 165 мкм · від 1,274 ₴/км ($28/км) · висока щільність',
    description: 'Ультратонке одномодове волокно FiberHome G.657.A1 зі зменшеним діаметром захисного покриття 165 мкм. Дозволяє зменшити діаметр кабелю, збільшити місткість лотків і спростити прокладання «невидимих» ліній у приміщеннях.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    popularRank: 5,
    specs: [
      ['Стандарт', 'ITU-T G.657.A1 (покриття 165 мкм)'],
      ['Діаметр покриття', '165 мкм (компакт-серія)'],
      ['Переваги', 'Підвищена щільність кабелю, стійкість до вигину'],
      ['Застосування', 'FTTH, внутрішній «невидимий» кабель, мікротрубки'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-mcf',
    sku: 'FH-MCF',
    image: '/public/images/products/fiber_mcf_spool_1796223207205.jpg',
    images: ['/public/images/products/fiber_mcf_spool_1796223207205.jpg'],
    category: 'fiber',
    subcategory: 'multicore',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome Multi-Core Fiber (багатожильне)',
    shortSpec: 'Multi-Core · від 1,350 ₴/км ($29.7/км) · кілька сердечників',
    description: 'Інноваційне багатожильне оптичне волокно FiberHome (Multi-Core Fiber), що об’єднує кілька незалежних оптичних сердечників в одній оболонці. Кратно збільшує ємність каналу та знижує витрати на кабельну каналізацію.',
    price: 1350,
    wholesaleNote: 'Від $29.7/км (1,350 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 25–40 днів',
    popularRank: 6,
    specs: [
      ['Тип волокна', 'Multi-Core Fiber (багатосердечникове)'],
      ['Конструкція', 'Кілька незалежних сердечників у єдиній оболонці'],
      ['Ключовий ефект', 'Кратне зростання пропускної здатності в одному каналі'],
      ['Застосування', 'Дальні магістралі, підводні кабелі, високощільні ЦОД'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g652d',
    sku: 'FH-G652D',
    image: '/public/images/products/fiber_g654e_spool_1796223204389.jpg',
    images: ['/public/images/products/fiber_g654e_spool_1796223204389.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.652.D (стандартне одномодове)',
    shortSpec: 'Стандартне SMF G.652.D · від 1,274 ₴/км ($28/км) · магістралі та мережі доступу',
    description: 'Класичне одномодове оптичне волокно FiberHome G.652.D з нульовою водяною вершиною (Zero Water Peak). Універсальне рішення для міжміських магістралей, регіональних мереж та мереж доступу.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    popularRank: 7,
    specs: [
      ['Стандарт', 'ITU-T G.652.D (Standard SMF)'],
      ['Згасання при 1310/1550 нм', '≤ 0.34 / ≤ 0.20 дБ/км'],
      ['Довжина хвилі нульової дисперсії', '1300 – 1324 нм'],
      ['Застосування', 'Магістралі, FTTx, міські мережі зв’язку'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g657b3',
    sku: 'FH-G657B3',
    image: '/public/images/products/fiber_g657a2_spool_1796223206257.jpg',
    images: ['/public/images/products/fiber_g657a2_spool_1796223206257.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.657.B3 (надстійке до вигинів)',
    shortSpec: 'Екстремальний вигин 5 мм · від 1,318 ₴/км ($29/км) · внутрішній монтаж',
    description: 'Спеціалізоване одномодове волокно FiberHome G.657.B3 з ультрамалим допустимим радіусом вигину (до 5 мм). Ідеально підходить для складних трас всередині будівель, плінтусів та квартирних абонентських вводів.',
    price: 1318,
    wholesaleNote: 'Від $29/км (1,318 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    popularRank: 8,
    specs: [
      ['Стандарт', 'ITU-T G.657.B3 (Extreme Bend-Insensitive)'],
      ['Мін. радіус вигину', '5 мм (зниження втрат на макровигин у рази)'],
      ['Робочий діапазон', '1260 – 1625 нм'],
      ['Застосування', 'Внутрішні кабелі, квартирні розетки, складні архітектурні траси'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om3',
    sku: 'FH-OM3-MMF',
    image: '/public/images/products/fiber_om4_spool_1796223205349.jpg',
    images: ['/public/images/products/fiber_om4_spool_1796223205349.jpg'],
    category: 'fiber',
    subcategory: 'mmf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM3 (A1-OM3 MMF для 10G/40G)',
    shortSpec: 'Багатомодове OM3 · від 1,274 ₴/км ($28/км) · ЦОД та корпоративні мережі',
    description: 'Оптимізоване лазером багатомодове волокно FiberHome OM3 (50/125 мкм) для високошвидкісних ліній 10GbE, 40GbE та 100GbE на коротких і середніх відстанях у дата-центрах.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    popularRank: 9,
    specs: [
      ['Стандарт', 'ITU-T G.651.1 / A1-OM3 MMF'],
      ['Смуга пропускання (EMB)', '≥ 2000 МГц·км на 850 нм'],
      ['Дальність зв’язку 10GbE', 'до 300 метрів (з трансиверами 850 нм)'],
      ['Застосування', 'Дата-центри, серверні кімнати, кампусні мережі'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-om2',
    sku: 'FH-OM2-MMF',
    image: '/public/images/products/fiber_om5_spool_1796223204992.jpg',
    images: ['/public/images/products/fiber_om5_spool_1796223204992.jpg'],
    category: 'fiber',
    subcategory: 'mmf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM2 (A1-OM2 MMF локальні мережі)',
    shortSpec: 'Багатомодове OM2 · від 1,274 ₴/км ($28/км) · локальні та кампусні мережі',
    description: 'Багатомодове оптичне волокно FiberHome OM2 (50/125 мкм) для локальних обчислювальних мереж, систем відеоспостереження та корпоративних ліній зв’язку середньої пропускної здатності.',
    price: 1274,
    wholesaleNote: 'Від $28/км (1,274 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    popularRank: 10,
    specs: [
      ['Стандарт', 'A1-OM2 MMF (50/125 мкм)'],
      ['Смуга пропускання', '500 МГц·км на 850 нм / 500 МГц·км на 1300 нм'],
      ['Застосування', 'Локальні мережі, промислові підприємства, системи безпеки'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-pz-single',
    sku: 'FH-PZ-G657A1',
    image: '/public/images/products/fiber_g657a1_spool_1796223206552.jpg',
    images: ['/public/images/products/fiber_g657a1_spool_1796223206552.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome PureAccess G.657.A1 (для абонентських вводів)',
    shortSpec: 'Абонентське G.657.A1 · від 1,297 ₴/км ($28.5/км) · дроп-кабелі FTTx',
    description: 'Спеціалізована серія PureAccess для абонентських дроп-кабелів та підключення останньої милі. Поєднує переваги сумісності з G.652.D та стійкість до вигинів класу A1.',
    price: 1297,
    wholesaleNote: 'Від $28.5/км (1,297 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    popularRank: 11,
    specs: [
      ['Стандарт', 'ITU-T G.657.A1 / G.652.D (PureAccess Series)'],
      ['Поляризаційна модова дисперсія (PMD)', '≤ 0.05 пс/км^0.5'],
      ['Застосування', 'Абонентські дроп-кабелі, повітряні та підземні вводи FTTx'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-arm-fiber',
    sku: 'FH-ARMOR-CORE',
    image: '/public/images/products/fiber_mcf_spool_1796223207205.jpg',
    images: ['/public/images/products/fiber_mcf_spool_1796223207205.jpg'],
    category: 'fiber',
    subcategory: 'multicore',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome ArmorCore (посилене для суворих умов)',
    shortSpec: 'Армоване/Посилене · від 1,411 ₴/км ($31/км) · важкі умови прокладання',
    description: 'Посилене оптичне волокно FiberHome з підвищеною стійкістю до механічних навантажень, натягу та температурних коливань. Розроблене для польових умов, ґрунтового занурення та промислових об’єктів.',
    price: 1411,
    wholesaleNote: 'Від $31/км (1,411 ₴/км) за обсягом закупівлі',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 25–40 днів',
    popularRank: 12,
    specs: [
      ['Тип волокна', 'ArmorCore Reinforced Specialty Fiber'],
      ['Механічний захист', 'Підвищена стійкість до натягу та бокового тиску'],
      ['Застосування', 'Ґрунтові кабелі, промислові мережі, екстремальні умови'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a2-025',
    sku: 'FH-G657A2-025',
    image: '/public/images/products/fiber_g657a2_spool_1796223206257.jpg',
    images: ['/public/images/products/fiber_g657a2_spool_1796223206257.jpg'],
    category: 'fiber',
    subcategory: 'smf',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G657A2, 0.25mm (для виробництва кабелю)',
    shortSpec: 'G657A2 0.25мм · 1,379 ₴/км ($30.30/км) · FOB Hong Kong',
    description: 'Single-mode fiber, for further cable-manufacturing, Not finished cable with outer PVC jacket. FOB Hong Kong price: USD 30.30/km.',
    price: 1379,
    wholesaleNote: '$30.30/км (1,379 ₴/км) FOB Hong Kong',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · FOB Hong Kong',
    popularRank: 13,
    specs: [
      ['Модель', 'G657A2, 0.25mm'],
      ['Призначення', 'Single-mode fiber for further cable-manufacturing (Not finished cable with outer PVC jacket)'],
      ['Ціна FOB Hong Kong', 'USD 30.30 / км'],
      ['Мін. партія для імпорту', 'від 1 котушки (авіа / море)']
    ]
  },
  {
    id: 'eve-18650-35v',
    sku: 'EVE-18650-35V',
    image: '/public/images/products/battery_eve.png',
    images: ['/public/images/products/battery_eve.png'],
    category: 'batteries',
    subcategory: 'eve',
    brand: 'EVE Energy',
    name: 'Акумулятор EVE 18650/35V (3.5Ah, Grade A)',
    shortSpec: '3600 pcs · 18 boxes · $1.42 / pc (65 ₴)',
    description: 'Li-ion акумулятор EVE 18650 35V (3.5Ah). Партія: 3,600 шт., повних 18 коробок. Ціна: $1.42 / 65 ₴ за шт. Grade A cells.',
    price: 65,
    wholesaleNote: '$1.42 / pc (65 ₴) · 3,600 шт. (18 коробок)',
    availability: 'in-stock',
    stockLabel: 'В наявності · 3,600 шт (18 коробок)',
    popularRank: 14,
    specs: [
      ['Модель', '18650/35V (3.5Ah)'],
      ['Кількість', '3,600 pcs (18 full boxes)'],
      ['Ціна', 'USD $1.42 / 65 ₴ за шт.'],
      ['Якість', 'Grade A Cells'],
      ['Тип', 'Li-ion NCM Cylindrical Cell']
    ]
  },
  {
    id: 'eve-21700-50pl',
    sku: 'EVE-21700-50PL',
    image: '/public/images/products/battery_eve.png',
    images: ['/public/images/products/battery_eve.png'],
    category: 'batteries',
    subcategory: 'eve',
    brand: 'EVE Energy',
    name: 'Акумулятор EVE 21700/50PL (Grade A)',
    shortSpec: '1040 pcs · 8 boxes · $3.06 / pc (139 ₴)',
    description: 'Li-ion акумулятор EVE 21700/50PL. Партія: 1,040 шт., повних 8 коробок. Ціна: $3.06 / 139 ₴ за шт. Grade A cells.',
    price: 139,
    wholesaleNote: '$3.06 / pc (139 ₴) · 1,040 шт. (8 коробок)',
    availability: 'in-stock',
    stockLabel: 'В наявності · 1,040 шт (8 коробок)',
    popularRank: 15,
    specs: [
      ['Модель', '21700/50PL'],
      ['Кількість', '1,040 pcs (8 full boxes)'],
      ['Ціна', 'USD $3.06 / 139 ₴ за шт.'],
      ['Якість', 'Grade A Cells'],
      ['Тип', 'Li-ion NCM Cylindrical Cell']
    ]
  },
  {
    id: 'smc-lead-shot',
    sku: 'LEAD-SHOT-01',
    image: '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66.jpeg',
    images: [
      '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66.jpeg',
      '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66 (1).jpeg',
      '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66 (2).jpeg',
      '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66 (3).jpeg',
      '/public/images/products/Gemini_Generated_Image_438ccc1c505c0b66 (4).jpeg'
    ],
    category: 'metals',
    subcategory: 'lead',
    brand: 'Postavka',
    name: 'Свинцевий дріб / Сплав (Lead Shot / Lead Alloy Shot)',
    shortSpec: 'Ø 0.25–20 мм · Чистота Pb ≥99.996% · Плотність 11.34 г/см³',
    description: 'Високоякісний свинцевий дріб та дріб зі свинцевого сплаву від перевіреного заводу-виробника. Основна сировина для свинцево-кислотних акумуляторів, радіаційного захисту та промислових сплавів.',
    price: 14500,
    wholesaleNote: 'Прямі заводські поставки',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю',
    popularRank: 16,
    specs: [
      ['Виробник', 'Завод-виробник (Китай)'],
      ['Чистота (Purity)', 'Pb ≥ 99,996%'],
      ['Розмір часток (Size)', 'Φ0,25 мм – Φ20 мм'],
      ['Твердість (Hardness)', '11,3 HV'],
      ['Щільність (Density)', '11,34 г/см³'],
      ['Температура плавлення', '320 °C'],
      ['Хімічний склад', 'Pb ≥ 99,9%, Zn 0,02%, Sn 0,01%, Cu 0,014%, Fe 0,01%, Al 0,01%, O 0,01%'],
      ['Мін. партія', 'Узгоджується з заводом (авіа / море)']
    ]
  }
];

const CART_KEY = 'postavka_cart_v1';
const priceFormatter = new Intl.NumberFormat('uk-UA');

function formatPrice(val) {
  return `${priceFormatter.format(val)} ₴`;
}

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('380')) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith('80')) return `+3${digits}`;
  if (digits.length === 10 && digits.startsWith('0')) return `+38${digits}`;
  if (digits.length === 9) return `+380${digits}`;
  if (digits.length >= 10 && digits.length <= 15) return `+${digits}`;
  return '';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getProductCategoryLabel(product) {
  const main = CATEGORY_TREE[product.category]?.label || product.category;
  const sub = CATEGORY_TREE[product.category]?.subcategories?.[product.subcategory] || '';
  return sub && product.subcategory !== 'all' ? `${main} / ${sub}` : main;
}

function renderProductMedia(product, focused = true) {
  if (focused && product.focus) {
    const style = `--fx:${product.focus.x};--fy:${product.focus.y};--fs:${product.focus.scale}`;
    return `<img class="is-focused" style="${style}" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
  }
  return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
}

function renderProductCardMedia(product) {
  const imgs = product.images && product.images.length > 0 ? product.images : [product.image];
  if (imgs.length <= 1) {
    return `<img src="${escapeHtml(imgs[0])}" alt="${escapeHtml(product.name)}" loading="lazy" data-open-product="${escapeHtml(product.id)}">`;
  }
  return `
    <div class="card-carousel" data-carousel-id="${escapeHtml(product.id)}" data-current="0">
      <div class="card-carousel-track" style="transform: translateX(0%)">
        ${imgs.map(img => `<img src="${escapeHtml(img)}" alt="${escapeHtml(product.name)}" loading="lazy" data-open-product="${escapeHtml(product.id)}">`).join('')}
      </div>
      <button type="button" class="card-carousel-prev" aria-label="Попередня">&#10094;</button>
      <button type="button" class="card-carousel-next" aria-label="Наступна">&#10095;</button>
      <div class="card-carousel-dots">
        ${imgs.map((_, i) => `<span class="card-dot ${i === 0 ? 'is-active' : ''}" data-index="${i}"></span>`).join('')}
      </div>
    </div>
  `;
}

(() => {
  const grid = document.querySelector('#catalog-grid');
  const emptyEl = document.querySelector('#catalog-empty');
  const countEl = document.querySelector('#catalog-count');
  const searchInput = document.querySelector('#catalog-search');
  const clearSearchBtn = document.querySelector('#catalog-search-clear');
  const sortSelect = document.querySelector('#catalog-sort');
  const categoryTabs = document.querySelector('#category-tabs');
  const subcategoryTabsContainer = document.querySelector('#subcategory-tabs');
  const resetFiltersBtn = document.querySelector('#reset-filters');

  const cartCountEl = document.querySelector('#cart-count');
  const openCartBtn = document.querySelector('#open-cart');
  const cartDrawer = document.querySelector('#cart-drawer');
  const cartCloseBtn = document.querySelector('#cart-close');
  const cartBody = document.querySelector('#cart-body');
  const cartCheckout = document.querySelector('#cart-checkout');
  const cartTotalEl = document.querySelector('#cart-total');
  const cartForm = document.querySelector('#cart-order-form');
  const cartSubmitBtn = document.querySelector('#cart-submit');
  const cartStatusEl = document.querySelector('#cart-status');

  const productModal = document.querySelector('#product-modal');
  const pmClose = document.querySelector('#pm-close');
  const pmMedia = document.querySelector('#pm-media');
  const pmSpecs = document.querySelector('#pm-specs');
  const pmKicker = document.querySelector('#pm-kicker');
  const pmTitle = document.querySelector('#pm-title');
  const pmStock = document.querySelector('#pm-stock');
  const pmDesc = document.querySelector('#pm-desc');
  const pmPrice = document.querySelector('#pm-price');
  const pmWholesale = document.querySelector('#pm-wholesale');
  const pmQty = document.querySelector('#pm-qty');
  const pmDec = document.querySelector('#pm-dec');
  const pmInc = document.querySelector('#pm-inc');
  const pmAdd = document.querySelector('#pm-add');
  const pmWholesaleLink = document.querySelector('#pm-wholesale-link');

  const toastEl = document.querySelector('#cart-toast');
  const toastTextEl = document.querySelector('#cart-toast-text');
  const toastOpenBtn = document.querySelector('#cart-toast-open');

  const lightboxModal = document.querySelector('#lightbox-modal');
  const lightboxImg = document.querySelector('#lightbox-img');
  const lightboxClose = document.querySelector('#lightbox-close');
  const lightboxPrev = document.querySelector('#lightbox-prev');
  const lightboxNext = document.querySelector('#lightbox-next');

  let state = {
    category: 'all',
    subcategory: 'all',
    query: '',
    sort: 'popular'
  };

  let cart = loadCart();
  let activeModalProduct = null;
  let modalQty = 1;
  let modalActiveIndex = 0;
  let toastTimer = null;

  let lightboxImages = [];
  let lightboxIndex = 0;

  function openLightbox(images, index = 0) {
    lightboxImages = images;
    lightboxIndex = index;
    if (!lightboxImages || lightboxImages.length === 0) return;
    lightboxImg.src = lightboxImages[lightboxIndex];
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', e => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', e => {
      e.stopPropagation();
      if (lightboxImages.length > 0) {
        lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
        lightboxImg.src = lightboxImages[lightboxIndex];
      }
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', e => {
      e.stopPropagation();
      if (lightboxImages.length > 0) {
        lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
        lightboxImg.src = lightboxImages[lightboxIndex];
      }
    });
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => item && PRODUCTS.some(p => p.id === item.id) && item.qty > 0);
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getProductQtyInCart(productId) {
    const found = cart.find(item => item.id === productId);
    return found ? found.qty : 0;
  }

  function addToCart(productId, qtyToAdd = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      cart.push({ id: productId, qty: qtyToAdd });
    }
    saveCart();
    updateCartBadge();
    renderCatalog();
    showToast(`${product.name} додано у кошик`);
  }

  function updateCartBadge() {
    cartCountEl.textContent = String(getCartCount());
  }

  function showToast(text) {
    toastTextEl.textContent = text;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  function readUrlState() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    const sub = params.get('subcategory');
    if (cat && CATEGORY_TREE[cat]) {
      state.category = cat;
      state.subcategory = (sub && CATEGORY_TREE[cat].subcategories && CATEGORY_TREE[cat].subcategories[sub]) ? sub : 'all';
    }
  }

  function updateUrlState() {
    const url = new URL(window.location);
    if (state.category === 'all') {
      url.searchParams.delete('category');
      url.searchParams.delete('subcategory');
    } else {
      url.searchParams.set('category', state.category);
      if (state.subcategory === 'all') {
        url.searchParams.delete('subcategory');
      } else {
        url.searchParams.set('subcategory', state.subcategory);
      }
    }
    window.history.replaceState({}, '', url);
  }

  function updatePageHeaders() {
    const tree = CATEGORY_TREE[state.category] || CATEGORY_TREE.all;
    let h1Text = tree.h1;
    let introText = tree.intro;
    let titleText = tree.title;
    let bcText = tree.breadcrumb;

    if (state.category !== 'all' && state.subcategory !== 'all' && tree.subcategories && tree.subcategories[state.subcategory]) {
      const subLabel = tree.subcategories[state.subcategory];
      h1Text = `${tree.h1} — ${subLabel}`;
      titleText = `${subLabel} (${tree.label}) — Postavka`;
      bcText = `${tree.label} / ${subLabel}`;
    }

    document.title = titleText;
    const h1El = document.querySelector('#page-h1');
    const introEl = document.querySelector('#page-intro');
    const bcEl = document.querySelector('#bc-current');
    if (h1El) h1El.textContent = h1Text;
    if (introEl) introEl.textContent = introText;
    if (bcEl) bcEl.textContent = bcText;

    // Update main category tabs active state
    if (categoryTabs) {
      for (const tab of categoryTabs.querySelectorAll('.filter-tab')) {
        tab.classList.toggle('is-active', tab.dataset.category === state.category);
      }
    }
  }

  function renderSubcategoryTabs() {
    const tree = CATEGORY_TREE[state.category];
    if (!tree || !tree.subcategories || Object.keys(tree.subcategories).length <= 1) {
      if (subcategoryTabsContainer) subcategoryTabsContainer.hidden = true;
      return;
    }

    if (subcategoryTabsContainer) {
      subcategoryTabsContainer.hidden = false;
      subcategoryTabsContainer.innerHTML = Object.entries(tree.subcategories).map(([subKey, subLabel]) => `
        <button type="button" class="sub-filter-tab ${state.subcategory === subKey ? 'is-active' : ''}" data-subcategory="${escapeHtml(subKey)}">${escapeHtml(subLabel)}</button>
      `).join('');
    }
  }

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    const list = PRODUCTS.filter(p => {
      if (state.category !== 'all') {
        if (p.category !== state.category) return false;
        if (state.subcategory !== 'all' && p.subcategory !== state.subcategory) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.sku} ${p.shortSpec} ${getProductCategoryLabel(p)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => a.popularRank - b.popularRank);
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    countEl.textContent = `Показано ${filtered.length} з ${PRODUCTS.length} позицій`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      grid.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    grid.hidden = false;
    emptyEl.hidden = true;

    grid.innerHTML = filtered.map(product => {
      const inCartQty = getProductQtyInCart(product.id);
      const stockClass = product.availability === 'in-stock' ? 'in-stock' : 'on-order';
      const addLabel = inCartQty > 0 ? `У кошику (${inCartQty})` : 'У кошик';
      const addClass = inCartQty > 0 ? 'button product-btn-add is-added' : 'button product-btn-add';

      return `
        <article class="product-card" data-product-id="${escapeHtml(product.id)}">
          <div class="product-media">
            ${renderProductCardMedia(product)}
          </div>
          <div class="product-body">
            <div class="product-kicker">${escapeHtml(getProductCategoryLabel(product))} · ${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
            <h3 class="product-title" data-open-product="${escapeHtml(product.id)}">${escapeHtml(product.name)}</h3>
            <p class="product-specs">${escapeHtml(product.shortSpec)}</p>
            <p class="product-stock ${stockClass}">${escapeHtml(product.stockLabel)}</p>
            <div class="product-footer">
              <div class="product-price-block">
                <span class="product-price">${formatPrice(product.price)}</span>
                <span class="product-wholesale">${escapeHtml(product.wholesaleNote)}</span>
              </div>
              <div class="product-card-actions">
                <button type="button" class="product-btn-info" data-open-product="${escapeHtml(product.id)}">Детальніше</button>
                ${inCartQty > 0 ? `
                  <div class="card-qty-controls">
                    <button type="button" class="card-qty-btn" data-card-dec="${escapeHtml(product.id)}" aria-label="Зменшити">−</button>
                    <span class="card-qty-val">${inCartQty}</span>
                    <button type="button" class="card-qty-btn" data-card-inc="${escapeHtml(product.id)}" aria-label="Збільшити">+</button>
                    <button type="button" class="card-remove-btn" data-card-del="${escapeHtml(product.id)}" aria-label="Видалити">&times;</button>
                  </div>
                ` : `
                  <button type="button" class="${addClass}" data-add-cart="${escapeHtml(product.id)}">${addLabel}</button>
                `}
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function openProductModal(productId, initialIndex = 0) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    activeModalProduct = product;
    modalQty = 1;
    pmQty.textContent = '1';
    modalActiveIndex = initialIndex;

    const productImages = product.images && product.images.length > 0 ? product.images : [product.image];

    function renderModalGallery() {
      const currentImg = productImages[modalActiveIndex] || productImages[0];
      pmMedia.innerHTML = `
        <div class="modal-gallery" data-modal-gallery="${escapeHtml(product.id)}">
          <div class="modal-gallery-main">
            <img id="pm-active-img" src="${escapeHtml(currentImg)}" alt="${escapeHtml(product.name)}" loading="lazy" style="cursor:zoom-in">
            ${productImages.length > 1 ? `
              <button type="button" class="modal-gallery-prev" aria-label="Попередня">&#10094;</button>
              <button type="button" class="modal-gallery-next" aria-label="Наступна">&#10095;</button>
              <div class="modal-gallery-dots">
                ${productImages.map((_, i) => `<span class="modal-dot ${i === modalActiveIndex ? 'is-active' : ''}" data-modal-dot="${i}"></span>`).join('')}
              </div>
            ` : ''}
          </div>
          ${productImages.length > 1 ? `
            <div class="product-gallery-thumbs">
              ${productImages.map((imgUrl, idx) => `
                <button type="button" class="product-thumb-btn ${idx === modalActiveIndex ? 'is-active' : ''}" data-thumb-index="${idx}">
                  <img src="${escapeHtml(imgUrl)}" alt="" loading="lazy">
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;

      const galleryEl = pmMedia.querySelector('.modal-gallery');
      if (galleryEl) {
        const prevBtn = galleryEl.querySelector('.modal-gallery-prev');
        const nextBtn = galleryEl.querySelector('.modal-gallery-next');
        const thumbs = galleryEl.querySelectorAll('.product-thumb-btn');
        const dots = galleryEl.querySelectorAll('.modal-dot');
        const mainImg = galleryEl.querySelector('#pm-active-img');

        if (prevBtn) {
          prevBtn.addEventListener('click', e => {
            e.stopPropagation();
            modalActiveIndex = (modalActiveIndex - 1 + productImages.length) % productImages.length;
            renderModalGallery();
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            modalActiveIndex = (modalActiveIndex + 1) % productImages.length;
            renderModalGallery();
          });
        }
        thumbs.forEach(btn => {
          btn.addEventListener('click', e => {
            e.stopPropagation();
            modalActiveIndex = parseInt(btn.dataset.thumbIndex, 10);
            renderModalGallery();
          });
        });
        dots.forEach(dot => {
          dot.addEventListener('click', e => {
            e.stopPropagation();
            modalActiveIndex = parseInt(dot.dataset.modalDot, 10);
            renderModalGallery();
          });
        });
        if (mainImg) {
          mainImg.addEventListener('click', () => {
            openLightbox(productImages, modalActiveIndex);
          });
        }

        let touchX = 0;
        galleryEl.addEventListener('touchstart', e => {
          touchX = e.changedTouches[0].screenX;
        }, { passive: true });
        galleryEl.addEventListener('touchend', e => {
          const diff = e.changedTouches[0].screenX - touchX;
          if (Math.abs(diff) > 40) {
            if (diff < 0) {
              modalActiveIndex = (modalActiveIndex + 1) % productImages.length;
            } else {
              modalActiveIndex = (modalActiveIndex - 1 + productImages.length) % productImages.length;
            }
            renderModalGallery();
          }
        }, { passive: true });
      }
    }

    renderModalGallery();
    pmSpecs.innerHTML = product.specs.map(([label, value]) => `
      <div class="product-dialog-spec-row">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `).join('');
    pmKicker.textContent = `${getProductCategoryLabel(product)} · ${product.brand} · Арт. ${product.sku}`;
    pmTitle.textContent = product.name;
    pmStock.textContent = product.stockLabel;
    pmStock.className = `product-stock ${product.availability === 'in-stock' ? 'in-stock' : 'on-order'}`;
    pmDesc.textContent = product.description;
    pmPrice.textContent = formatPrice(product.price);
    pmWholesale.textContent = product.wholesaleNote;
    updateWholesaleLink();
    productModal.hidden = false;
    document.body.style.overflow = 'hidden';
    pmClose.focus();
  }

  function updateWholesaleLink() {
    if (!activeModalProduct) return;
    const text = `Опт / під замовлення: ${activeModalProduct.name} (${activeModalProduct.sku}), кількість: ${modalQty} шт.`;
    pmWholesaleLink.href = `../?mode=${encodeURIComponent('Збірна партія')}&product=${encodeURIComponent(text)}#quote`;
  }

  function closeProductModal() {
    productModal.hidden = true;
    document.body.style.overflow = '';
    activeModalProduct = null;
  }

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = `
        <div style="text-align:center;padding:34px 12px;color:var(--muted)">
          <p style="font-family:var(--font-display);font-weight:700;color:var(--ink);margin-bottom:6px">Кошик порожній</p>
          <p style="margin:0;font-size:.9rem">Додайте позиції з каталогу, щоб оформити замовлення або оптовий запит.</p>
        </div>`;
      cartTotalEl.textContent = '0 ₴';
      cartCheckout.hidden = true;
      return;
    }

    let total = 0;
    cartBody.innerHTML = cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';
      const lineTotal = product.price * item.qty;
      total += lineTotal;
      return `
        <div class="cart-item" data-cart-id="${escapeHtml(product.id)}">
          <div class="cart-item-thumb">${renderProductMedia(product)}</div>
          <div>
            <div class="cart-item-title">${escapeHtml(product.name)}</div>
            <div class="cart-item-sku">${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
            <div class="cart-item-row">
              <div class="cart-qty">
                <button type="button" data-cart-dec="${escapeHtml(product.id)}" aria-label="Зменшити">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${escapeHtml(product.id)}" aria-label="Збільшити">+</button>
              </div>
              <span class="cart-item-price">${formatPrice(lineTotal)}</span>
              <button type="button" class="cart-remove" data-cart-del="${escapeHtml(product.id)}">Видалити</button>
            </div>
          </div>
        </div>`;
    }).join('');

    cartTotalEl.textContent = formatPrice(total);
    cartCheckout.hidden = false;
  }

  function openCartDrawer() {
    cartStatusEl.hidden = true;
    renderCart();
    cartDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
    cartCloseBtn.focus();
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  function updateCarousel(carousel, direction) {
    const productId = carousel.dataset.carouselId;
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product || !product.images) return;
    let current = parseInt(carousel.dataset.current || '0', 10);
    current = (current + direction + product.images.length) % product.images.length;
    setCarouselIndex(carousel, current);
  }

  function setCarouselIndex(carousel, index) {
    carousel.dataset.current = String(index);
    const track = carousel.querySelector('.card-carousel-track');
    if (track) {
      track.style.transform = `translateX(-${index * 100}%)`;
    }
    const dots = carousel.querySelectorAll('.card-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === index);
    });
  }

  categoryTabs.addEventListener('click', event => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    state.subcategory = 'all';
    renderSubcategoryTabs();
    updatePageHeaders();
    updateUrlState();
    renderCatalog();
  });

  if (subcategoryTabsContainer) {
    subcategoryTabsContainer.addEventListener('click', event => {
      const btn = event.target.closest('[data-subcategory]');
      if (!btn) return;
      state.subcategory = btn.dataset.subcategory;
      for (const tab of subcategoryTabsContainer.querySelectorAll('.sub-filter-tab')) {
        tab.classList.toggle('is-active', tab === btn);
      }
      updatePageHeaders();
      updateUrlState();
      renderCatalog();
    });
  }

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value;
    clearSearchBtn.hidden = !state.query;
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.query = '';
    clearSearchBtn.hidden = true;
    renderCatalog();
    searchInput.focus();
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderCatalog();
  });

  resetFiltersBtn.addEventListener('click', () => {
    state = { category: 'all', subcategory: 'all', query: '', sort: 'popular' };
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    sortSelect.value = 'popular';
    renderSubcategoryTabs();
    updatePageHeaders();
    updateUrlState();
    renderCatalog();
  });

  grid.addEventListener('click', event => {
    const prevBtn = event.target.closest('.card-carousel-prev');
    if (prevBtn) {
      event.stopPropagation();
      event.preventDefault();
      const carousel = prevBtn.closest('.card-carousel');
      updateCarousel(carousel, -1);
      return;
    }
    const nextBtn = event.target.closest('.card-carousel-next');
    if (nextBtn) {
      event.stopPropagation();
      event.preventDefault();
      const carousel = nextBtn.closest('.card-carousel');
      updateCarousel(carousel, 1);
      return;
    }
    const dot = event.target.closest('.card-dot');
    if (dot) {
      event.stopPropagation();
      event.preventDefault();
      const carousel = dot.closest('.card-carousel');
      const idx = parseInt(dot.dataset.index, 10);
      setCarouselIndex(carousel, idx);
      return;
    }
    const cardDec = event.target.closest('[data-card-dec]');
    if (cardDec) {
      event.stopPropagation();
      const productId = cardDec.dataset.cardDec;
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
        saveCart();
        updateCartBadge();
        renderCatalog();
      }
      return;
    }
    const cardInc = event.target.closest('[data-card-inc]');
    if (cardInc) {
      event.stopPropagation();
      const productId = cardInc.dataset.cardInc;
      const item = cart.find(i => i.id === productId);
      if (item) {
        item.qty += 1;
        saveCart();
        updateCartBadge();
        renderCatalog();
      }
      return;
    }
    const cardDel = event.target.closest('[data-card-del]');
    if (cardDel) {
      event.stopPropagation();
      const productId = cardDel.dataset.cardDel;
      cart = cart.filter(i => i.id !== productId);
      saveCart();
      updateCartBadge();
      renderCatalog();
      return;
    }
    const addBtn = event.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1);
      return;
    }
    const openTrigger = event.target.closest('[data-open-product]');
    if (openTrigger) {
      const productId = openTrigger.dataset.openProduct;
      const carousel = openTrigger.closest('.product-card')?.querySelector('.card-carousel');
      let slideIdx = 0;
      if (carousel) {
        slideIdx = parseInt(carousel.dataset.current || '0', 10);
      }
      openProductModal(productId, slideIdx);
    }
  });

  pmClose.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', event => {
    if (event.target === productModal) closeProductModal();
  });
  pmDec.addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      pmQty.textContent = String(modalQty);
      updateWholesaleLink();
    }
  });
  pmInc.addEventListener('click', () => {
    modalQty += 1;
    pmQty.textContent = String(modalQty);
    updateWholesaleLink();
  });
  pmAdd.addEventListener('click', () => {
    if (!activeModalProduct) return;
    addToCart(activeModalProduct.id, modalQty);
    closeProductModal();
  });

  openCartBtn.addEventListener('click', openCartDrawer);
  toastOpenBtn.addEventListener('click', () => {
    toastEl.hidden = true;
    openCartDrawer();
  });
  cartCloseBtn.addEventListener('click', closeCartDrawer);
  cartDrawer.addEventListener('click', event => {
    if (event.target === cartDrawer) closeCartDrawer();
  });

  cartBody.addEventListener('click', event => {
    const dec = event.target.closest('[data-cart-dec]');
    if (dec) {
      const item = cart.find(i => i.id === dec.dataset.cartDec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== dec.dataset.cartDec);
        saveCart();
        updateCartBadge();
        renderCart();
        renderCatalog();
      }
      return;
    }
    const inc = event.target.closest('[data-cart-inc]');
    if (inc) {
      const item = cart.find(i => i.id === inc.dataset.cartInc);
      if (item) {
        item.qty += 1;
        saveCart();
        updateCartBadge();
        renderCart();
        renderCatalog();
      }
      return;
    }
    const del = event.target.closest('[data-cart-del]');
    if (del) {
      cart = cart.filter(i => i.id !== del.dataset.cartDel);
      saveCart();
      updateCartBadge();
      renderCart();
      renderCatalog();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!productModal.hidden) closeProductModal();
      if (!cartDrawer.hidden) closeCartDrawer();
      if (!lightboxModal.hidden) closeLightbox();
    }
  });

  for (const field of [cartForm.elements.name, cartForm.elements.phone, cartForm.elements.city]) {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      cartStatusEl.hidden = true;
    });
  }

  cartForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (cart.length === 0) return;

    const name = cartForm.elements.name.value.trim();
    const phone = normalizePhone(cartForm.elements.phone.value.trim());
    const city = cartForm.elements.city.value.trim();
    const comment = cartForm.elements.comment.value.trim();

    cartForm.elements.name.setCustomValidity(name ? '' : 'Вкажіть ваше ім’я.');
    cartForm.elements.phone.setCustomValidity(phone ? '' : 'Вкажіть коректний номер телефону.');
    cartForm.elements.city.setCustomValidity(city ? '' : 'Вкажіть місто або відділення Нової Пошти.');
    if (!cartForm.reportValidity()) return;

    let total = 0;
    const itemLines = cart.map(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return '';
      const sum = p.price * item.qty;
      total += sum;
      return `• ${p.name} (${p.sku}) × ${item.qty} шт. = ${formatPrice(sum)}`;
    }).filter(Boolean);

    const messageLines = [
      'Замовлення з каталогу Postavka',
      ...itemLines,
      `Разом: ${formatPrice(total)}`,
      `Доставка: ${city}`,
      `Телефон: ${phone}`
    ];
    if (comment) messageLines.push(`Коментар: ${comment}`);
    const orderText = messageLines.join('\n');

    cartSubmitBtn.disabled = true;
    cartSubmitBtn.textContent = 'Надсилаємо…';
    cartStatusEl.hidden = true;

    try {
      const body = new URLSearchParams();
      body.append(GOOGLE_FORM_CATALOG.fields.name, name);
      body.append(GOOGLE_FORM_CATALOG.fields.email, '');
      body.append(GOOGLE_FORM_CATALOG.fields.phone, phone);
      body.append(GOOGLE_FORM_CATALOG.fields.message, orderText);

      await fetch(GOOGLE_FORM_CATALOG.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body
      });

      cart = [];
      saveCart();
      updateCartBadge();
      renderCatalog();
      cartForm.reset();

      cartBody.innerHTML = `
        <div style="border:1px solid #b8dfcb;background:#f0faf5;border-radius:14px;padding:22px">
          <p style="font-family:var(--font-display);font-weight:800;font-size:1.1rem;color:#1b6d49;margin-bottom:8px">Замовлення прийнято</p>
          <p style="margin:0 0 14px;color:var(--ink);font-size:.94rem">Дякуємо, ${escapeHtml(name)}! Менеджер отримав перелік товарів і зв’яжеться з вами за номером ${escapeHtml(phone)} найближчим часом.</p>
          <a class="button" href="https://wa.me/380660647854?text=${encodeURIComponent(orderText)}" target="_blank" rel="noopener noreferrer">Надіслати деталі у WhatsApp</a>
        </div>`;
      cartCheckout.hidden = true;
    } catch {
      cartStatusEl.textContent = 'Не вдалося надіслати автоматично. Зв’яжіться з менеджером за номером +38 066 064 78 54.';
      cartStatusEl.style.color = '#b33a3a';
      cartStatusEl.hidden = false;
    } finally {
      cartSubmitBtn.disabled = false;
      cartSubmitBtn.textContent = 'Оформити замовлення';
    }
  });

  // Expose filter application for header mega-menu instant switching
  window.applyCatalogFilter = function(cat, sub) {
    state.category = cat || 'all';
    state.subcategory = sub || 'all';
    renderSubcategoryTabs();
    updatePageHeaders();
    updateUrlState();
    renderCatalog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initialize state from URL params if present
  readUrlState();
  renderSubcategoryTabs();
  updatePageHeaders();
  updateCartBadge();
  renderCatalog();
})();
