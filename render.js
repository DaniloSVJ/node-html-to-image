const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

async function htmlParaImagem() {
  // Ler o arquivo HTML na mesma pasta
  const html = fs.readFileSync("mini-painel-ganhar.html", "utf8");

  // Abrir navegador headless
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Definir tamanho da imagem
  await page.setViewport({ width: 1200, height: 800 });

  // Carregar o HTML
  await page.setContent(html, { waitUntil: "networkidle0" });

  // Gerar screenshot
  await page.screenshot({
    path: "saida.jpeg",
    type: "jpeg",
    quality: 90,
    fullPage: true,
  });

  await browser.close();
  console.log("Imagem gerada: saida.jpeg");
}

// Executar
htmlParaImagem();
