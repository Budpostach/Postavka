import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

const blockedPaths = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/vercel.json',
  '/CNAME',
  '/README.md',
  '/SECURITY.md',
]);

app.use((req, res, next) => {
  const cleanPath = req.path.replace(/\/+$/, '') || '/';
  if (
    req.path.split('/').some((segment) => segment.startsWith('.')) ||
    req.path.startsWith('/node_modules') ||
    blockedPaths.has(cleanPath)
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

app.get('/postavka-site.zip', (req, res) => {
  res.download(path.join(__dirname, 'postavka-site.zip'), 'postavka-site.zip');
});

app.get(['/feed.xml', '/google-shopping.xml'], (req, res) => {
  const protocol = req.headers['x-forwarded-proto'] || req.protocol;
  const host = req.get('host');
  const baseUrl = `${protocol}://${host}`;

  const products = [
    {
      id: 'fh-g654e',
      title: 'Оптоволокно FiberHome G.654.E (наднизьке згасання)',
      description: 'Магістральне одномодове волокно FiberHome G.654.E з наднизьким загасанням та збільшеною ефективною площею. 400G/800G.',
      link: `${baseUrl}/katalog/#fh-g654e`,
      image_link: `${baseUrl}/public/images/products/fiber_g654e_spool_1796223204389.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om5',
      title: 'Оптоволокно FiberHome OM5 (A1-OM5 MMF широкосмугове)',
      description: 'Широкосмугове багатомодове волокно FiberHome OM5, оптимізоване для SWDM 850–950 нм. ЦОД та ШІ-кластери.',
      link: `${baseUrl}/katalog/#fh-om5`,
      image_link: `${baseUrl}/public/images/products/fiber_om5_spool_1796223204992.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om4pro',
      title: 'Оптоволокно FiberHome OM4 PRO (A1-OM4 PRO MMF)',
      description: 'Високопродуктивне багатомодове оптичне волокно FiberHome серії OM4 PRO для дата-центрів та корпоративних мереж.',
      link: `${baseUrl}/katalog/#fh-om4pro`,
      image_link: `${baseUrl}/public/images/products/fiber_om4_spool_1796223205349.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657a2',
      title: 'Оптоволокно FiberHome G.657.A2 (стійке до вигинів)',
      description: 'Одномодове оптичне волокно FiberHome G.657.A2. Котушки 50.4 км та 60.4 км з цінами від $27.3/км (1,242 ₴/км) до $28.3/км (1,288 ₴/км).',
      link: `${baseUrl}/katalog/#fh-g657a2`,
      image_link: `${baseUrl}/public/images/products/fiber_g657a2_spool_1796223206257.jpg`,
      price: '1242 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657a1-165',
      title: 'Оптоволокно FiberHome 165µm G.657.A1 (зменшений діаметр)',
      description: 'Ультратонке одномодове волокно FiberHome G.657.A1 з покриттям 165 мкм. Висока щільність, FTTH та мікрокабель.',
      link: `${baseUrl}/katalog/#fh-g657a1-165`,
      image_link: `${baseUrl}/public/images/products/fiber_g657a1_spool_1796223206552.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-mcf',
      title: 'Оптоволокно FiberHome Multi-Core Fiber (багатожильне)',
      description: 'Багатожильне оптичне волокно FiberHome (Multi-Core Fiber) з кількома сердечниками. Магістралі й ЦОД.',
      link: `${baseUrl}/katalog/#fh-mcf`,
      image_link: `${baseUrl}/public/images/products/fiber_mcf_spool_1796223207205.jpg`,
      price: '1350 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g652d',
      title: 'Оптоволокно FiberHome G.652.D (стандартне одномодове)',
      description: 'Класичне одномодове оптичне волокно FiberHome G.652.D з нульовою водяною вершиною (Zero Water Peak).',
      link: `${baseUrl}/katalog/#fh-g652d`,
      image_link: `${baseUrl}/public/images/products/fiber_g654e_spool_1796223204389.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657b3',
      title: 'Оптоволокно FiberHome G.657.B3 (надстійке до вигинів)',
      description: 'Спеціалізоване одномодове волокно FiberHome G.657.B3 з ультрамалим допустимим радіусом вигину (до 5 мм).',
      link: `${baseUrl}/katalog/#fh-g657b3`,
      image_link: `${baseUrl}/public/images/products/fiber_g657a2_spool_1796223206257.jpg`,
      price: '1318 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om3',
      title: 'Оптоволокно FiberHome OM3 (A1-OM3 MMF для 10G/40G)',
      description: 'Оптимізоване лазером багатомодове волокно FiberHome OM3 (50/125 мкм) для ліній 10GbE та 40GbE.',
      link: `${baseUrl}/katalog/#fh-om3`,
      image_link: `${baseUrl}/public/images/products/fiber_om4_spool_1796223205349.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om2',
      title: 'Оптоволокно FiberHome OM2 (A1-OM2 MMF локальні мережі)',
      description: 'Багатомодове оптичне волокно FiberHome OM2 (50/125 мкм) для локальних та кампусних мереж.',
      link: `${baseUrl}/katalog/#fh-om2`,
      image_link: `${baseUrl}/public/images/products/fiber_om5_spool_1796223204992.jpg`,
      price: '1274 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-pz-single',
      title: 'Оптоволокно FiberHome PureAccess G.657.A1 (для абонентських вводів)',
      description: 'Спеціалізована серія PureAccess для абонентських дроп-кабелів та підключення останньої милі.',
      link: `${baseUrl}/katalog/#fh-pz-single`,
      image_link: `${baseUrl}/public/images/products/fiber_g657a1_spool_1796223206552.jpg`,
      price: '1297 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-arm-fiber',
      title: 'Оптоволокно FiberHome ArmorCore (посилене для суворих умов)',
      description: 'Посилене оптичне волокно FiberHome з підвищеною стійкістю до механічних навантажень та натягу.',
      link: `${baseUrl}/katalog/#fh-arm-fiber`,
      image_link: `${baseUrl}/public/images/products/fiber_mcf_spool_1796223207205.jpg`,
      price: '1411 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657a2-025',
      title: 'Оптоволокно FiberHome G657A2, 0.25mm (для виробництва кабелю)',
      description: 'Single-mode fiber, for further cable-manufacturing, Not finished cable with outer PVC jacket. USD 30.30/km.',
      link: `${baseUrl}/katalog/#fh-g657a2-025`,
      image_link: `${baseUrl}/public/images/products/fiber_g657a2_spool_1796223206257.jpg`,
      price: '1379 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'eve-18650-35v',
      title: 'Акумулятор EVE 18650/35V (3.5Ah, Grade A)',
      description: 'Li-ion акумулятор EVE 18650 35V (3.5Ah). 3,600 шт. (18 коробок). Ціна: $1.42 / 65 ₴.',
      link: `${baseUrl}/katalog/#eve-18650-35v`,
      image_link: `${baseUrl}/public/images/products/battery_eve.png`,
      price: '65 UAH',
      availability: 'in_stock',
      brand: 'EVE Energy'
    },
    {
      id: 'eve-21700-50pl',
      title: 'Акумулятор EVE 21700/50PL (Grade A)',
      description: 'Li-ion акумулятор EVE 21700/50PL. 1,040 шт. (8 коробок). Ціна: $3.06 / 139 ₴.',
      link: `${baseUrl}/katalog/#eve-21700-50pl`,
      image_link: `${baseUrl}/public/images/products/battery_eve.png`,
      price: '139 UAH',
      availability: 'in_stock',
      brand: 'EVE Energy'
    },
    {
      id: 'smc-lead-shot',
      title: 'Свинцевий дріб / Сплав (Lead Shot / Lead Alloy Shot)',
      description: 'Високоякісний свинцевий дріб та дріб зі свинцевого сплаву. Чистота Pb ≥99.996%, густина 11.34 г/см³.',
      link: `${baseUrl}/katalog/#smc-lead-shot`,
      image_link: `${baseUrl}/public/images/products/product-1.jpg`,
      price: '14500 UAH',
      availability: 'preorder',
      brand: 'Postavka'
    }
  ];

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n`;
  xml += `  <channel>\n`;
  xml += `    <title>Postavka — Каталог оптоволокна FiberHome</title>\n`;
  xml += `    <link>${baseUrl}/katalog/</link>\n`;
  xml += `    <description>Прямі поставки оптичного волокна FiberHome з Китаю в Україну</description>\n`;

  products.forEach(p => {
    xml += `    <item>\n`;
    xml += `      <g:id>${p.id}</g:id>\n`;
    xml += `      <g:title><![CDATA[${p.title}]]></g:title>\n`;
    xml += `      <g:description><![CDATA[${p.description}]]></g:description>\n`;
    xml += `      <g:link>${p.link}</g:link>\n`;
    xml += `      <g:image_link>${p.image_link}</g:image_link>\n`;
    xml += `      <g:brand>${p.brand}</g:brand>\n`;
    xml += `      <g:condition>new</g:condition>\n`;
    xml += `      <g:availability>${p.availability}</g:availability>\n`;
    xml += `      <g:price>${p.price}</g:price>\n`;
    xml += `      <g:product_type>Оптичне волокно &gt; ${p.brand}</g:product_type>\n`;
    xml += `    </item>\n`;
  });

  xml += `  </channel>\n`;
  xml += `</rss>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.send(xml);
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/public', express.static(path.join(__dirname, 'public')));

app.use(
  express.static(__dirname, {
    extensions: ['html'],
    dotfiles: 'deny',
    setHeaders(res, filePath) {
      if (/\.(html|js|css)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-store, must-revalidate');
      }
    },
  })
);

app.listen(PORT, HOST, () => {
  console.log(`Postavka static server running at http://${HOST}:${PORT}`);
});
