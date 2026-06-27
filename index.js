import { Solver } from '@2captcha/captcha-solver';
import puppeteer from 'puppeteer';

const API_Key = ''
const solver = new Solver(API_Key);

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

await page.goto('https://2captcha.com/demo/cloudflare-turnstile');

const sitekey = await page.$eval(
  '.cf-turnstile',
  el => el.getAttribute('data-sitekey')
);

const result = await solver.cloudflareTurnstile({
  sitekey: sitekey,
  pageurl: page.url(),  // ← was "url"
});

await page.evaluate(token => {
  document.querySelector('[name="cf-turnstile-response"]').value = token;
}, result.data);

await page.click('button[type="submit"]');

// await browser.close();