import { chromium } from 'playwright';
import { config } from '../config/index.js';

class ScraperService {
  constructor() {
    this._cache = null;
    this._cacheTimestamp = 0;
  }

  async getGoldPrice() {
    const cached = this.getCachedPrice();
    if (cached) {
      return { price: cached.price, cached: true, lastUpdated: cached.lastUpdated };
    }

    try {
      const price = await this._scrapeFromWeb();
      this._cache = { price, lastUpdated: new Date().toISOString() };
      this._cacheTimestamp = Date.now();
      return { price, cached: false, lastUpdated: this._cache.lastUpdated };
    } catch (error) {
      console.warn(`Scraping failed: ${error.message}. Using fallback price.`);
      return {
        price: config.FALLBACK_PRICE,
        cached: false,
        lastUpdated: new Date().toISOString(),
        fallback: true,
      };
    }
  }

  getCachedPrice() {
    if (this._cache && (Date.now() - this._cacheTimestamp) < config.CACHE_TTL_MS) {
      return this._cache;
    }
    return null;
  }

  async _scrapeFromWeb() {
    let browser = null;
    try {
      browser = await chromium.launch({ headless: true });
      const page = await browser.newPage();
      await page.goto(config.SCRAPE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(3000);

      const price = await page.evaluate(() => {
        const trs = document.querySelectorAll('tr');
        for (const tr of trs) {
          const cells = tr.querySelectorAll('td, th');
          if (cells.length >= 3) {
            const firstCell = cells[0].textContent.trim();
            if (firstCell === 'ทองรูปพรรณ' || firstCell.includes('ทองรูปพรรณ 96.5%')) {
              // 3rd column is usually 'ขายออก' (Sell Out) or 2nd column if structure changes
              // Based on 'ทองรูปพรรณ 63,217.20 65,500.00', the 3rd cell is the sell price.
              // For 'ทองรูปพรรณ 96.5% 65,500.00 63,217.20 n/a', the 2nd cell is the sell price.
              const sellText = firstCell.includes('96.5%') ? cells[1].textContent : cells[2].textContent;
              const match = sellText.match(/([\d,.]+)/);
              if (match) return parseFloat(match[1].replace(/,/g, ''));
            }
          }
        }
        return null;
      });

      if (!price) throw new Error('Could not extract gold price from page');
      return price;
    } finally {
      if (browser) await browser.close();
    }
  }

  clearCache() {
    this._cache = null;
    this._cacheTimestamp = 0;
  }
}

export const scraperService = new ScraperService();
export { ScraperService };
