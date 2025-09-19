const puppeteer = require('puppeteer');


(async () => {
    const browser = await puppeteer.launch({ headless: true,userDataDir: '/tmp/myChromeSession' });
    const page = await browser.newPage();
    await page.goto( 'https://expressjs.com/en/starter/basic-routing.html' );

    
  
});