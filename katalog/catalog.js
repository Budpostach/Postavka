const GOOGLE_FORM_CATALOG = Object.assign({
  actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSezv8bDo25NNwaiJG61_NbVcL-v-tF2sZG2RBbT69QlIitIRw/formResponse',
  fields: {
    name: 'entry.379256972',
    email: 'entry.397614626',
    phone: 'entry.41542907',
    message: 'entry.1553886599'
  }
}, window.POSTAVKA_GOOGLE_FORM || {});

const CATEGORY_LABELS = {
  fiber: 'Оптоволокно',
  generators: 'Генератори та живлення',
  'power-tools': 'Електроінструмент',
  welding: 'Зварювання',
  compressors: 'Компресори',
  garden: 'Садова техніка',
  'hand-tools': 'Ручний інструмент'
};

const SVG_SCHEMATICS = {
  inverterGen: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="44" y="42" width="172" height="106" rx="18" fill="#18303b" stroke="#0b1f29" stroke-width="3"/>
      <path d="M96 42V28a8 8 0 0 1 8-8h52a8 8 0 0 1 8 8v14" stroke="#0b1f29" stroke-width="8" stroke-linecap="round"/>
      <rect x="64" y="64" width="76" height="62" rx="8" fill="#234250"/>
      <path d="M74 78h56M74 90h56M74 102h56M74 114h56" stroke="#85a4ad" stroke-width="4" stroke-linecap="round"/>
      <rect x="154" y="64" width="44" height="62" rx="8" fill="#d7f66a"/>
      <circle cx="176" cy="84" r="10" fill="#0b1f29"/>
      <rect x="163" y="103" width="26" height="12" rx="3" fill="#0b1f29"/>
      <circle cx="68" cy="152" r="8" fill="#0f2b36"/>
      <circle cx="192" cy="152" r="8" fill="#0f2b36"/>
    </svg>`,
  grinder: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="80" cy="96" r="48" fill="#9fb2b8" stroke="#0f2b36" stroke-width="4"/>
      <circle cx="80" cy="96" r="16" fill="#0f2b36"/>
      <path d="M52 54a48 48 0 0 1 62 6" stroke="#1b3744" stroke-width="10" stroke-linecap="round"/>
      <rect x="82" y="76" width="112" height="38" rx="12" fill="#18303b" stroke="#0b1f29" stroke-width="3"/>
      <rect x="116" y="84" width="48" height="22" rx="5" fill="#d7f66a"/>
      <path d="M194 95h32" stroke="#0b1f29" stroke-width="8" stroke-linecap="round"/>
      <path d="M104 76V50" stroke="#0f2b36" stroke-width="10" stroke-linecap="round"/>
    </svg>`,
  migWelder: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="46" y="48" width="156" height="104" rx="12" fill="#1b3440" stroke="#0b1f29" stroke-width="3"/>
      <path d="M88 48V34h72v14" stroke="#0b1f29" stroke-width="6" stroke-linecap="round"/>
      <rect x="64" y="68" width="54" height="32" rx="5" fill="#0b1f29"/>
      <text x="91" y="90" text-anchor="middle" fill="#d7f66a" font-family="monospace" font-weight="700" font-size="16">280A</text>
      <circle cx="152" cy="84" r="13" fill="#d7f66a" stroke="#0b1f29" stroke-width="3"/>
      <circle cx="182" cy="84" r="10" fill="#89a4ac" stroke="#0b1f29" stroke-width="2"/>
      <circle cx="76" cy="128" r="10" fill="#d7f66a" stroke="#0b1f29" stroke-width="3"/>
      <circle cx="114" cy="128" r="10" fill="#89a4ac" stroke="#0b1f29" stroke-width="3"/>
      <path d="M174 128c26 0 40 10 40 24" stroke="#0f2b36" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  compressor50: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="38" y="96" width="178" height="46" rx="23" fill="#18303b" stroke="#0b1f29" stroke-width="3"/>
      <rect x="92" y="50" width="76" height="46" rx="8" fill="#2c4b59" stroke="#0b1f29" stroke-width="3"/>
      <rect x="108" y="34" width="24" height="18" rx="3" fill="#d7f66a" stroke="#0b1f29" stroke-width="2"/>
      <rect x="138" y="34" width="24" height="18" rx="3" fill="#d7f66a" stroke="#0b1f29" stroke-width="2"/>
      <circle cx="74" cy="78" r="12" fill="#fff" stroke="#0b1f29" stroke-width="3"/>
      <path d="M74 78l6-6" stroke="#0b1f29" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="192" cy="146" r="16" fill="#0b1f29"/>
      <circle cx="192" cy="146" r="6" fill="#d7f66a"/>
      <rect x="56" y="142" width="14" height="14" rx="3" fill="#0b1f29"/>
    </svg>`,
  brushcutter: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 134 198 44" stroke="#2c4b59" stroke-width="8" stroke-linecap="round"/>
      <rect x="176" y="30" width="44" height="32" rx="8" fill="#18303b" stroke="#0b1f29" stroke-width="3"/>
      <rect x="184" y="38" width="24" height="14" rx="4" fill="#d7f66a"/>
      <path d="M110 95c-14-24 12-36 22-14M124 88c20-12 30 6 16 18" stroke="#0b1f29" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="52" cy="134" rx="28" ry="10" fill="#d7f66a" stroke="#0b1f29" stroke-width="3"/>
      <circle cx="52" cy="134" r="6" fill="#0b1f29"/>
    </svg>`,
  laserLevel: `
    <svg viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="86" y="44" width="88" height="94" rx="14" fill="#18303b" stroke="#0b1f29" stroke-width="3"/>
      <rect x="112" y="28" width="36" height="22" rx="5" fill="#d7f66a" stroke="#0b1f29" stroke-width="2.5"/>
      <rect x="68" y="76" width="22" height="32" rx="5" fill="#d7f66a" stroke="#0b1f29" stroke-width="2.5"/>
      <circle cx="130" cy="92" r="14" fill="#0b1f29" stroke="#d7f66a" stroke-width="3"/>
      <path d="M26 92h36M180 92h54M130 16v10M130 144v20" stroke="#2b7a78" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
    </svg>`
};

const PRODUCTS = [
  {
    id: 'fg-3500',
    sku: 'BP-FG3500',
    category: 'generators',
    brand: 'Forte',
    name: 'Генератор бензиновий 3.5 кВт (мідна обмотка)',
    shortSpec: '3.0 / 3.5 кВт · 4-тактний OHV · бак 15 л · 2×220В',
    description: 'Надійний бензиновий генератор для приватного будинку, майстерні та будівельних об’єктів. Стабілізація напруги AVR, посилена сталева рама та колеса для транспортування.',
    price: 14900,
    wholesaleNote: 'Опт від 5 шт. — 12 400 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/generator.jpg',
    popularRank: 1,
    specs: [
      ['Номінальна / макс. потужність', '3.0 / 3.5 кВт'],
      ['Обмотка альтернатора', '100% мідь'],
      ['Об’єм паливного бака', '15 л'],
      ['Вага брутто / габарити', '44 кг · 61 × 45 × 46 см'],
      ['Мін. партія для імпорту', 'від 5 шт. (LCL / FCL)']
    ]
  },
  {
    id: 'hs-cd20',
    sku: 'BP-CD20BL',
    category: 'power-tools',
    brand: 'Haisser',
    name: 'Шуруповерт безщітковий 20V Li-Ion (2 АКБ + кейс)',
    shortSpec: '60 Н·м · безщітковий двигун · 2×2.0 А·год · патрон 13 мм',
    description: 'Компактний ударний дриль-шуруповерт із безщітковим мотором та металевим швидкозатискним патроном. Комплектується двома акумуляторами 20V і зарядним пристроєм.',
    price: 3450,
    wholesaleNote: 'Опт від 10 шт. — 2 690 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/drill.jpg',
    popularRank: 2,
    specs: [
      ['Крутний момент', '60 Н·м (21+3 ступені)'],
      ['Тип двигуна', 'Безщітковий (Brushless)'],
      ['Акумулятори в комплекті', '2 × 20V 2.0 А·год'],
      ['Вага комплекту', '2.8 кг у кейсі'],
      ['Мін. партія для імпорту', 'від 10 шт. (авіа / море)']
    ]
  },
  {
    id: 'ft-mma250',
    sku: 'BP-MMA250',
    category: 'welding',
    brand: 'Forte',
    name: 'Зварювальний інвертор MMA-250D з дисплеєм',
    shortSpec: '20–250 А · IGBT · електрод 1.6–5.0 мм · Anti-Stick',
    description: 'Компактний інверторний зварювальний апарат із цифровим дисплеєм, функціями Hot Start, Arc Force та захистом від перегріву. Стабільно працює при зниженій напрузі від 170 В.',
    price: 4190,
    wholesaleNote: 'Опт від 10 шт. — 3 280 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/welding.jpg',
    popularRank: 3,
    specs: [
      ['Діапазон зварювального струму', '20 – 250 А'],
      ['Діаметр електродів', '1.6 – 5.0 мм'],
      ['Тривалість ввімкнення (ПВ)', '60% при 250 А'],
      ['Комплектація', 'Кабелі з тримачем та масою'],
      ['Мін. партія для імпорту', 'від 10 шт.']
    ]
  },
  {
    id: 'ft-fl24',
    sku: 'BP-AC24',
    category: 'compressors',
    brand: 'Werk',
    name: 'Компресор повітряний 24 л · 1.5 кВт (прямий привід)',
    shortSpec: 'Ресивер 24 л · 206 л/хв · 8 бар · 2 манометри',
    description: 'Масляний поршневий компресор для СТО, шиномонтажу, фарбування та роботи з пневмоінструментом. Оснащений двома манометрами, регулятором тиску та швидкознімним штуцером.',
    price: 5650,
    wholesaleNote: 'Опт від 6 шт. — 4 590 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/compressor.jpg',
    popularRank: 4,
    specs: [
      ['Об’єм ресивера', '24 л'],
      ['Продуктивність на вході', '206 л/хв'],
      ['Робочий тиск / потужність', '8 бар · 1.5 кВт (220 В)'],
      ['Вага нетто / габарити', '22.5 кг · 58 × 27 × 60 см'],
      ['Мін. партія для імпорту', 'від 6 шт. (море LCL)']
    ]
  },
  {
    id: 'gr-lm42',
    sku: 'BP-LM42E',
    category: 'garden',
    brand: 'Grunfeld',
    name: 'Газонокосарка електрична 1800 Вт · ширина 42 см',
    shortSpec: '1800 Вт · косіння 42 см · травозбірник 45 л · 5 рівнів',
    description: 'Маневрена газонокосарка з центральним 5-ступеневим регулюванням висоти скошування (25–75 мм), містким комбінованим травозбірником і складною ручкою.',
    price: 5290,
    wholesaleNote: 'Опт від 8 шт. — 4 150 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/garden.jpg',
    popularRank: 5,
    specs: [
      ['Потужність двигуна', '1800 Вт (220–240 В)'],
      ['Ширина захоплення', '42 см'],
      ['Висота скошування', '25 – 75 мм (5 позицій)'],
      ['Об’єм травозбірника', '45 л'],
      ['Мін. партія для імпорту', 'від 8 шт.']
    ]
  },
  {
    id: 'hs-108',
    sku: 'BP-TK108',
    category: 'hand-tools',
    brand: 'Haisser',
    name: 'Набір інструментів 108 од. Cr-V (1/4" та 1/2")',
    shortSpec: 'Сталь Cr-V 50BV30 · 72-зубні тріскачки · кейс',
    description: 'Універсальний професійний набір торцевих головок, біт, карданів і подовжувачів із хром-ванадієвої сталі для автосервісу та домашньої майстерні.',
    price: 3890,
    wholesaleNote: 'Опт від 10 шт. — 2 980 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    image: '../public/catalog/toolkit.jpg',
    popularRank: 6,
    specs: [
      ['Кількість предметів', '108 од.'],
      ['Матеріал', 'Cr-V 50BV30, сатинове покриття'],
      ['Квадрати приводу', '1/4" та 1/2"'],
      ['Вага комплекту', '6.4 кг'],
      ['Мін. партія для імпорту', 'від 10 шт.']
    ]
  },
  {
    id: 'ft-ig2500',
    sku: 'BP-IG2500',
    category: 'generators',
    brand: 'Forte',
    name: 'Інверторний генератор 2.5 кВт (тихий кожух)',
    shortSpec: '2.2 / 2.5 кВт · чиста синусоїда · ECO-режим · 19 кг',
    description: 'Інверторний генератор із правильною синусоїдою для живлення газових котлів, серверів, медичної та чутливої електроніки. Закритий шумоізоляційний корпус.',
    price: 17800,
    wholesaleNote: 'Під замовлення · опт від 4 шт. — 14 600 ₴',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 25–40 днів',
    svgKey: 'inverterGen',
    popularRank: 7,
    specs: [
      ['Потужність ном. / макс.', '2.2 / 2.5 кВт (чиста синусоїда)'],
      ['Рівень шуму (7 м)', '58 дБ'],
      ['Виходи', '2×220В + 2×USB + 12В'],
      ['Вага / габарити', '19.5 кг · 49 × 30 × 45 см'],
      ['Умови поставки', 'Море LCL або авіа (без палива)']
    ]
  },
  {
    id: 'wk-ag125',
    sku: 'BP-AG125S',
    category: 'power-tools',
    brand: 'Werk',
    name: 'Болгарка (УШМ) 125 мм · 1100 Вт з регулюванням обертів',
    shortSpec: '1100 Вт · диск 125 мм · 3000–11000 об/хв · плавний пуск',
    description: 'Кутова шліфувальна машина з подовженою ручкою, плавним пуском і регулятором частоти обертів для різання, шліфування металу та каменю.',
    price: 1850,
    wholesaleNote: 'Опт від 15 шт. — 1 380 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    svgKey: 'grinder',
    popularRank: 8,
    specs: [
      ['Споживана потужність', '1100 Вт'],
      ['Діаметр диска', '125 мм (різьба M14)'],
      ['Оберти холостого ходу', '3000 – 11000 об/хв'],
      ['Вага інструменту', '2.1 кг'],
      ['Мін. партія для імпорту', 'від 15 шт.']
    ]
  },
  {
    id: 'ft-mig280',
    sku: 'BP-MIG280',
    category: 'welding',
    brand: 'Forte',
    name: 'Зварювальний напівавтомат MIG/MMA-280 (без газу / з газом)',
    shortSpec: 'MIG/MAG + MMA · дріт 0.8–1.0 мм · котушка до 5 кг',
    description: 'Універсальний напівавтомат 2-в-1 для роботи з флюсовим дротом без балона або в середовищі захисного газу, а також ручного дугового зварювання.',
    price: 8950,
    wholesaleNote: 'Під замовлення · опт від 5 шт. — 7 100 ₴',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    svgKey: 'migWelder',
    popularRank: 9,
    specs: [
      ['Режими роботи', 'MIG / MAG / FLUX / MMA'],
      ['Діапазон струму', '40 – 280 А'],
      ['Подача дроту', 'Металевий механізм, котушка 1–5 кг'],
      ['Вага апарата', '11.8 кг'],
      ['Мін. партія для імпорту', 'від 5 шт.']
    ]
  },
  {
    id: 'ft-ac50',
    sku: 'BP-AC50V',
    category: 'compressors',
    brand: 'Forte',
    name: 'Компресор 2-циліндровий 50 л · 2.2 кВт (420 л/хв)',
    shortSpec: 'Ресивер 50 л · V-подібний блок · 420 л/хв · 8 бар',
    description: 'Високопродуктивний двоциліндровий компресор з V-подібним розташуванням поршнів для пневмогайковертів, піскоструминних камер і виробничих ліній.',
    price: 10900,
    wholesaleNote: 'Під замовлення · опт від 4 шт. — 8 850 ₴',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 30–45 днів',
    svgKey: 'compressor50',
    popularRank: 10,
    specs: [
      ['Об’єм ресивера', '50 л'],
      ['Продуктивність', '420 л/хв (2 циліндри)'],
      ['Потужність двигуна', '2.2 кВт (220 В)'],
      ['Вага брутто', '41 кг'],
      ['Умови поставки', 'Морська консолідація (LCL)']
    ]
  },
  {
    id: 'ft-bc430',
    sku: 'BP-BC430',
    category: 'garden',
    brand: 'Forte',
    name: 'Мотокоса бензинова 2.5 кВт (ніж + шпуля + ремінь)',
    shortSpec: '52 см³ · 2.5 кВт · цільна штанга 28 мм · ранцевий ремінь',
    description: 'Потужний тример із хромованим циліндром 52 см³ та нерозбірною штангою з посиленим редуктором для скошування густої трави й порослі.',
    price: 4250,
    wholesaleNote: 'Опт від 8 шт. — 3 390 ₴/шт',
    availability: 'in-stock',
    stockLabel: 'В наявності на складі в Києві',
    svgKey: 'brushcutter',
    popularRank: 11,
    specs: [
      ['Двигун', '2-тактний, 52 см³ (2.5 кВт)'],
      ['Тип штанги', 'Цільна, сталевий вал 28 мм'],
      ['Комплектація', 'Ніж 3Т, 40Т з побідитом, шпуля, ремінь'],
      ['Вага', '7.6 кг'],
      ['Мін. партія для імпорту', 'від 8 шт.']
    ]
  },
  {
    id: 'hs-ll3d',
    sku: 'BP-LL3D12',
    category: 'hand-tools',
    brand: 'Haisser',
    name: 'Лазерний рівень 3D (12 ліній, зелений промінь) + штатив',
    shortSpec: '3×360° зелений діод · дальність до 40 м · Li-Ion АКБ · кейс',
    description: 'Професійний лазерний нівелір із трьома площинами 360°, самовирівнюванням ±4°, пультом дистанційного керування та магнітним кронштейном у кейсі.',
    price: 2990,
    wholesaleNote: 'Опт від 10 шт. — 2 250 ₴/шт',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · авіа 12–16 днів',
    svgKey: 'laserLevel',
    popularRank: 12,
    specs: [
      ['Площини проєкції', '3 × 360° (12 зелених ліній)'],
      ['Точність нівелювання', '±0.2 мм/м'],
      ['Живлення', 'Li-Ion 4000 мА·год + зарядка USB-C'],
      ['Комплектація', 'Кейс, штатив-мікроліфт, магнітний тримач, пульт'],
      ['Умови поставки', 'Швидка авіадоставка або збірна партія']
    ]
  },
  {
    id: 'fh-g654e',
    sku: 'FH-G654E',
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.654.E (наднизьке згасання)',
    shortSpec: '≤ 0.17 дБ/км @ 1550 нм · ефективна площа ~125 мкм² · 400G/800G',
    description: 'Магістральне одномодове волокно FiberHome G.654.E з наднизьким загасанням та збільшеною ефективною площею (~125 мкм²). Мінімізує нелінійні ефекти, підвищує OSNR і подовжує безретрансляційну дальність передачі для ліній 400G/800G та ЦОД.',
    price: 26500,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '49%', y: '58%', scale: '1.95' },
    popularRank: 7,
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
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM5 (A1-OM5 MMF широкосмугове)',
    shortSpec: '850–950 нм · SWDM мультиплексування · ЦОД та ШІ-кластери 400G/800G',
    description: 'Широкосмугове багатомодове волокно FiberHome OM5, оптимізоване для технології короткохвильового спектрального мультиплексування (SWDM) у діапазоні 850–950 нм. Дозволяє передавати кілька каналів одним волокном і знижувати вартість СКС.',
    price: 22400,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '81%', y: '50%', scale: '1.95' },
    popularRank: 8,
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
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome OM4 PRO (A1-OM4 PRO MMF)',
    shortSpec: 'Багатомодове OM4 PRO · 850 нм · висока смуга пропускання 100G/400G',
    description: 'Високопродуктивне багатомодове оптичне волокно FiberHome серії OM4 PRO для коротких і середніх високошвидкісних магістралей у дата-центрах та корпоративних мережах.',
    price: 18600,
    wholesaleNote: 'Котушка 25.2 км · опт за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 20–35 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '13%', y: '66%', scale: '1.95' },
    popularRank: 9,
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
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome G.657.A2 (стійке до вигинів)',
    shortSpec: 'Одномодове G.657.A2 · радіус вигину від 7.5 мм · FTTH / FTTB',
    description: 'Одномодове оптичне волокно FiberHome G.657.A2 зі зниженою чутливістю до макровигинів. Оптимальне рішення для абонентських підключень FTTH, FTTB та щільного монтажу всередині приміщень.',
    price: 10800,
    wholesaleNote: 'Котушка 25.2 км · опт від 10 котушок',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '45%', y: '20%', scale: '2.05' },
    popularRank: 10,
    specs: [
      ['Стандарт', 'ITU-T G.657.A2 (сумісне з G.652.D)'],
      ['Мін. радіус вигину', '7.5 мм'],
      ['Робочий діапазон', '1260 – 1625 нм'],
      ['Застосування', 'FTTH, FTTB, патч-корди, щільні муфти'],
      ['Мін. партія для імпорту', 'від 2 котушок (авіа / море)']
    ]
  },
  {
    id: 'fh-g657a1-165',
    sku: 'FH-G657A1-165',
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome 165µm G.657.A1 (зменшений діаметр)',
    shortSpec: 'Покриття 165 мкм · G.657.A1 · висока щільність · FTTH та мікрокабель',
    description: 'Ультратонке одномодове волокно FiberHome G.657.A1 зі зменшеним діаметром захисного покриття 165 мкм. Дозволяє зменшити діаметр кабелю, збільшити місткість лотків і спростити прокладання «невидимих» ліній у приміщеннях.',
    price: 11400,
    wholesaleNote: 'Котушка 25.2 км · опт від 10 котушок',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 18–30 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '62%', y: '18%', scale: '2.05' },
    popularRank: 11,
    specs: [
      ['Стандарт', 'ITU-T G.657.A1 (покриття 165 мкм)'],
      ['Діаметр покриття', '165 мкм (компакт-серія)'],
      ['Переваги', 'Підвищена щільність кабелю, стійкість до вигину'],
      ['Застосування', 'FTTH, внутрішній «невидимий» кабель, мікротрубки'],
      ['Мін. партія для імпорту', 'від 2 котушок (авіа / море)']
    ]
  },
  {
    id: 'fh-mcf',
    sku: 'FH-MCF',
    category: 'fiber',
    brand: 'FiberHome',
    name: 'Оптоволокно FiberHome Multi-Core Fiber (багатожильне)',
    shortSpec: 'Multi-Core · кілька сердечників в одному волокні · магістралі й ЦОД',
    description: 'Інноваційне багатожильне оптичне волокно FiberHome (Multi-Core Fiber), що об’єднує кілька незалежних оптичних сердечників в одній оболонці. Кратно збільшує ємність каналу та знижує витрати на кабельну каналізацію.',
    price: 34900,
    wholesaleNote: 'Котушка · оптова ціна за обсягом',
    availability: 'on-order',
    stockLabel: 'Під замовлення з Китаю · 25–40 днів',
    image: '../public/assets/aistudio/6fb8fa35-4959-4108-a78d-23c124cf834c_1caca356.jpg',
    focus: { x: '19%', y: '22%', scale: '2.05' },
    popularRank: 12,
    specs: [
      ['Тип волокна', 'Multi-Core Fiber (багатосердечникове)'],
      ['Конструкція', 'Кілька незалежних сердечників у єдиній оболонці'],
      ['Ключовий ефект', 'Кратне зростання пропускної здатності в одному каналі'],
      ['Застосування', 'Дальні магістралі, підводні кабелі, високощільні ЦОД'],
      ['Мін. партія для імпорту', 'Індивідуальне узгодження з фабрикою']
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

function renderProductMedia(product, focused = true) {
  if (product.image) {
    if (focused && product.focus) {
      const style = `--fx:${product.focus.x};--fy:${product.focus.y};--fs:${product.focus.scale}`;
      return `<img class="is-focused" style="${style}" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
    }
    return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" referrerpolicy="no-referrer">`;
  }
  return `<div class="product-svg-stage">${SVG_SCHEMATICS[product.svgKey] || ''}</div>`;
}

(() => {
  const grid = document.querySelector('#catalog-grid');
  const emptyEl = document.querySelector('#catalog-empty');
  const countEl = document.querySelector('#catalog-count');
  const searchInput = document.querySelector('#catalog-search');
  const clearSearchBtn = document.querySelector('#catalog-search-clear');
  const sortSelect = document.querySelector('#catalog-sort');
  const categoryTabs = document.querySelector('#category-tabs');
  const availabilityTabs = document.querySelector('#availability-tabs');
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

  let state = {
    category: 'all',
    availability: 'all',
    query: '',
    sort: 'popular'
  };

  let cart = loadCart();
  let activeModalProduct = null;
  let modalQty = 1;
  let toastTimer = null;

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

  function getFilteredProducts() {
    const q = state.query.trim().toLowerCase();
    const list = PRODUCTS.filter(p => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.availability !== 'all' && p.availability !== state.availability) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.sku} ${p.shortSpec} ${CATEGORY_LABELS[p.category]}`.toLowerCase();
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
    countEl.textContent = `Показано ${filtered.length} з ${PRODUCTS.length} товарів`;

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
          <div class="product-media" data-open-product="${escapeHtml(product.id)}">
            ${renderProductMedia(product)}
          </div>
          <div class="product-body">
            <div class="product-kicker">${escapeHtml(CATEGORY_LABELS[product.category])} · ${escapeHtml(product.brand)} · ${escapeHtml(product.sku)}</div>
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
                <button type="button" class="${addClass}" data-add-cart="${escapeHtml(product.id)}">${addLabel}</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    activeModalProduct = product;
    modalQty = 1;
    pmQty.textContent = '1';
    pmMedia.innerHTML = renderProductMedia(product);
    pmSpecs.innerHTML = product.specs.map(([label, value]) => `
      <div class="product-dialog-spec-row">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `).join('');
    pmKicker.textContent = `${CATEGORY_LABELS[product.category]} · ${product.brand} · Арт. ${product.sku}`;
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
          <p style="margin:0;font-size:.9rem">Додайте інструменти або обладнання з каталогу, щоб оформити замовлення або оптовий запит.</p>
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

  categoryTabs.addEventListener('click', event => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    for (const tab of categoryTabs.querySelectorAll('.filter-tab')) {
      tab.classList.toggle('is-active', tab === btn);
    }
    renderCatalog();
  });

  availabilityTabs.addEventListener('click', event => {
    const btn = event.target.closest('[data-avail]');
    if (!btn) return;
    state.availability = btn.dataset.avail;
    for (const tab of availabilityTabs.querySelectorAll('.avail-tab')) {
      tab.classList.toggle('is-active', tab === btn);
    }
    renderCatalog();
  });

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
    state = { category: 'all', availability: 'all', query: '', sort: 'popular' };
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    sortSelect.value = 'popular';
    for (const tab of categoryTabs.querySelectorAll('.filter-tab')) {
      tab.classList.toggle('is-active', tab.dataset.category === 'all');
    }
    for (const tab of availabilityTabs.querySelectorAll('.avail-tab')) {
      tab.classList.toggle('is-active', tab.dataset.avail === 'all');
    }
    renderCatalog();
  });

  grid.addEventListener('click', event => {
    const addBtn = event.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1);
      return;
    }
    const openTrigger = event.target.closest('[data-open-product]');
    if (openTrigger) {
      openProductModal(openTrigger.dataset.openProduct);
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

  updateCartBadge();
  renderCatalog();
})();
