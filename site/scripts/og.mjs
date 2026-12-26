// Draws public/og-ar.png and public/og-en.png from the running site: node scripts/og.mjs
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(`http://localhost:3200/${lang === "en" ? "en" : ""}`);
  const title = await page.locator("h1 span").allInnerTexts();
  const plan = await page.locator(".stage svg").evaluate((el) => {
    el.querySelectorAll("[data-house], [data-scenes]:not([data-scenes~=hero])").forEach((n) => n.remove());
    return el.outerHTML;
  });
  const css = readFileSync("app/fonts.css", "utf8").replace(/url\("\.\/(fonts\/[^"]+)"\)/g, (_, f) =>
    `url(data:font/woff2;base64,${readFileSync(`app/${f}`).toString("base64")})`);
  const logo = readFileSync("public/logo.webp").toString("base64");
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await card.setContent(`<html dir="${lang === "ar" ? "rtl" : "ltr"}"><style>${css}
    body{margin:0;width:1200px;height:630px;background:#141415;color:#ededed;font-family:"Plex Arabic";display:grid;grid-template-columns:1fr 620px;align-items:center;gap:24px;padding:0 64px;box-sizing:border-box}
    h1{font-weight:500;font-size:${lang === "ar" ? 58 : 46}px;line-height:1.3;margin:40px 0 0} img{height:56px}
    svg{width:620px;height:auto} .walls rect{fill:#ededed} .thin path{fill:none;stroke:#85858b;stroke-width:1.5}
    text{fill:#a1a1a6;text-anchor:middle;font-size:20px} .room{fill:#ededed} .dim{font-family:"Plex Mono";direction:ltr}</style>
    <div><img src="data:image/webp;base64,${logo}"><h1>${title.join("<br>")}</h1></div>${plan}</html>`);
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: `public/og-${lang}.png` });
}
await browser.close();
