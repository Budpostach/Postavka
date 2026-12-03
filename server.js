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
      description: 'Магістральне одномодове волокно FiberHome G.654.E з наднизьким загасанням та збільшеною ефективною площею (~125 мкм²). 400G/800G.',
      link: `${baseUrl}/katalog/#fh-g654e`,
      image_link: `${baseUrl}/src/assets/images/fiber_g654e_spool_1796223204389.jpg`,
      price: '26500 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om5',
      title: 'Оптоволокно FiberHome OM5 (A1-OM5 MMF широкосмугове)',
      description: 'Широкосмугове багатомодове волокно FiberHome OM5, оптимізоване для SWDM 850–950 нм. ЦОД та ШІ-кластери 400G/800G.',
      link: `${baseUrl}/katalog/#fh-om5`,
      image_link: `${baseUrl}/src/assets/images/fiber_om5_spool_1796223204992.jpg`,
      price: '22400 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-om4pro',
      title: 'Оптоволокно FiberHome OM4 PRO (A1-OM4 PRO MMF)',
      description: 'Високопродуктивне багатомодове оптичне волокно FiberHome серії OM4 PRO для дата-центрів та корпоративних мереж.',
      link: `${baseUrl}/katalog/#fh-om4pro`,
      image_link: `${baseUrl}/src/assets/images/fiber_om4_spool_1796223205349.jpg`,
      price: '18600 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657a2',
      title: 'Оптоволокно FiberHome G.657.A2 (стійке до вигинів)',
      description: 'Одномодове оптичне волокно FiberHome G.657.A2. Котушки 50.4 км та 60.4 км з цінами від $27.3/км (1,242 ₴/км) до $28.3/км (1,288 ₴/км).',
      link: `${baseUrl}/katalog/#fh-g657a2`,
      image_link: `${baseUrl}/src/assets/images/fiber_g657a2_spool_1796223206257.jpg`,
      price: '1242 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-g657a1-165',
      title: 'Оптоволокно FiberHome 165µm G.657.A1 (зменшений діаметр)',
      description: 'Ультратонке одномодове волокно FiberHome G.657.A1 з покриттям 165 мкм. Висока щільність, FTTH та мікрокабель.',
      link: `${baseUrl}/katalog/#fh-g657a1-165`,
      image_link: `${baseUrl}/src/assets/images/fiber_g657a1_spool_1796223206552.jpg`,
      price: '11400 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
    },
    {
      id: 'fh-mcf',
      title: 'Оптоволокно FiberHome Multi-Core Fiber (багатожильне)',
      description: 'Багатожильне оптичне волокно FiberHome (Multi-Core Fiber) з кількома сердечниками. Магістралі й ЦОД.',
      link: `${baseUrl}/katalog/#fh-mcf`,
      image_link: `${baseUrl}/src/assets/images/fiber_mcf_spool_1796223207205.jpg`,
      price: '34900 UAH',
      availability: 'preorder',
      brand: 'FiberHome'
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
