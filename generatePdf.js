const puppeteer = require('puppeteer');
const path = require('path');

async function generatePdf() {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    const htmlPath = path.join(__dirname, 'index.html');
    const htmlUrl = `file://${htmlPath}`;

    await page.goto(htmlUrl, {
      waitUntil: 'networkidle0'
    });

    await page.emulateMediaType('print');

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      },
      preferCSSPageSize: true
    });

    await browser.close();

    const fs = require('fs');
    fs.writeFileSync('curriculo-joao-lucas-mota.pdf', pdfBuffer);

    console.log('PDF gerado com sucesso: curriculo-joao-lucas-mota.pdf');

  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
  }
}

generatePdf();