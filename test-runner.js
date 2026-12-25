import http from 'http';
import fs from 'fs';
import path from 'path';

console.log('====================================================');
console.log('🧪 ALI ABDELAZIM PORTFOLIO — AUTOMATED TEST SUITE');
console.log('   Framework: ISO 25010 & ISTQB Quality Standards');
console.log('====================================================\n');

const results = {
  total: 0,
  passed: 0,
  failed: 0,
  tests: []
};

function assertTest(name, condition, details = '') {
  results.total++;
  if (condition) {
    results.passed++;
    console.log(`  ✅ PASS: ${name}`);
    results.tests.push({ name, status: 'PASS', details });
  } else {
    results.failed++;
    console.error(`  ❌ FAIL: ${name} — ${details}`);
    results.tests.push({ name, status: 'FAIL', details });
  }
}

// 1. Static Asset & Structure Validation
console.log('📦 1. Testing Core Files & Asset Integrity:');
const requiredFiles = [
  'index.html',
  'package.json',
  'tsconfig.json',
  'tailwind.config.js',
  'netlify.toml',
  'README.md',
  'design-research.md',
  'dist/index.html',
  'public/favicon.svg',
  'public/results/meta-equipment-supplier.webp',
  'public/results/meta-software-company.webp',
  'public/results/meta-web-app-agency.webp',
  'public/results/store-search-sales.webp',
  'public/results/salla-ecommerce.webp',
  'public/results/shopify-usd-scale.webp',
  'public/results/store-season-sales.webp',
  'public/results/snap-digital-subscriptions.webp',
  'public/results/snap-nfc-car-hanger.webp',
  'public/results/snap-home-services-app.webp',
  'public/results/snap-car-brokerage-leads.webp',
  'public/results/meta-coffee-gear-store.webp',
  'public/results/meta-ecommerce-web-design.webp',
  'public/results/meta-statistics-academy.webp',
  'public/testimonials/message-1.webp',
  'public/testimonials/message-2.webp',
  'public/testimonials/message-3.webp',
  'public/Ali_Abdelazim_Resume.pdf',
  'public/cv.pdf',
  'public/og-image.png',
  'public/ali-logo.webp',
  'public/ali-abdelazim-small.webp',
  'public/robots.txt',
  'public/sitemap.xml'
];

requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  assertTest(`File exists: ${file}`, exists, exists ? '' : `Missing required file ${file}`);
});

// 2. Unit Economics Simulator Math Integrity Test
console.log('\n🧮 2. Testing Unit Economics Mathematical Logic:');
const ts = await import('typescript');
const { breakEven } = await import(
  'data:text/javascript,' +
    encodeURIComponent(ts.default.transpile(fs.readFileSync('src/lib/breakEven.ts', 'utf8'), { module: 99, target: 99 }))
);
const run = breakEven(200, 110, 5000);
assertTest('Calculator: break-even return, rounded up', run.roas === 2.23, `Got ${run.roas}`);
assertTest('Calculator: most to pay per order', run.maxCostPerOrder === 90, `Got ${run.maxCostPerOrder}`);
assertTest('Calculator: orders to cover the budget', run.orders === 56, `Got ${run.orders}`);
assertTest('Calculator: exact values are not rounded up', breakEven(100, 50, 1000).roas === 2 && breakEven(100, 50, 1000).orders === 20);
assertTest('Calculator: no margin gives no result', breakEven(100, 100, 5000) === null && breakEven(100, 120, 5000) === null);

// 3. Contact & Phone / Email Format Integrity
console.log('\n📫 3. Testing Contact Channels & Credentials:');
const contentFile = fs.readFileSync('src/data/site.ts', 'utf8');
assertTest('Email credential check', contentFile.includes('ali.performance.ads@gmail.com'));
assertTest('Phone number check', contentFile.includes('+20 155 322 4824'));
assertTest('WhatsApp link check', contentFile.includes('201553224824'));
assertTest('LinkedIn link check', contentFile.includes('https://www.linkedin.com/in/ali-abdelazim/'));
assertTest('CV file reference check', contentFile.includes('/Ali_Abdelazim_Resume.pdf'));

// 4. HTTP Live Server Health & Status 200
console.log('\n🌐 4. Testing Live HTTP Server Response:');
function testHttp(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, data }));
    }).on('error', (err) => resolve({ statusCode: 500, error: err.message }));
  });
}

(async () => {
  const serverCheck = await testHttp('http://localhost:4173/');
  assertTest('HTTP Status 200 on /', serverCheck.statusCode === 200, `Status: ${serverCheck.statusCode}`);
  assertTest('HTML contains viewport tag', serverCheck.data?.includes('width=device-width'), 'Missing viewport meta');
  assertTest('HTML contains Alexandria font', serverCheck.data?.includes('family=Alexandria'), 'Missing Alexandria font');

  const assetCheck = await testHttp('http://localhost:4173/results/meta-equipment-supplier.webp');
  assertTest('Asset HTTP Status 200: /results/meta-equipment-supplier.webp', assetCheck.statusCode === 200, `Status: ${assetCheck.statusCode}`);

  console.log('\n====================================================');
  console.log(`📊 TEST EXECUTION SUMMARY:`);
  console.log(`   Total Tests: ${results.total}`);
  console.log(`   Passed:      ${results.passed}`);
  console.log(`   Failed:      ${results.failed}`);
  console.log(`   Success Rate: ${((results.passed / results.total) * 100).toFixed(1)}%`);
  console.log('====================================================\n');

  if (results.failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
})();
