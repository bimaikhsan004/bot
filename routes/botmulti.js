
var express = require('express');
var router = express.Router({mergeParams: true});
const puppeteer = require('puppeteer');
const fs = require('fs');
const { route } = require('.');
const agents = require('./agents');
const Swal = require('sweetalert2');



/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('botmulti', { title: 'Bot' });
  
});

router.post('/multisubmit', function(req, res, next) {
  const allbody = req.body;
  const link = req.body.link;
  const link2 = req.body.link2;
  const jumlah = Number(req.body.jumlah);
  const detik = Number(req.body.detik);

  console.log('Data Terkirim : ',{ allbody });
  function delay(time) {
   return new Promise(function(resolve) { 
       setTimeout(resolve, time)
   });
    }
   
  (async () => {
    
    
    const allAgents = await agents.getAgents();
    
    let count = 1;
    while (count <= jumlah) {
      const browser = await puppeteer.launch({ headless: true,userDataDir: '/tmp/myChromeSession' });
    
      
        const randomIndex = Math.floor(Math.random() * allAgents.length);
        const randomItem = allAgents[randomIndex];
        console.log(count,randomItem.chatText);

        const page = await browser.newPage();
        await page.goto( link );
        
        await page
            .locator('#editable-message-text').fill(randomItem.chatText);
        await page
            .locator('.send').click();
       

        await delay(detik);
        await page.close();

        const page2 = await browser.newPage();

        await page2.goto( link2 );
        await page2
            .locator('#editable-message-text').fill(randomItem.chatText);
        await page2
            .locator('.send').click();
       

        
        await delay(detik);
        await page2.close();
        await browser.close(); 

        //await page.evaluate(() => new Promise(r => setTimeout(r, jumlah)));
        count++;
        if (count == jumlah) {
            await browser.close(); 
            res.redirect('/');
        } 
    }
  })();
  
});

module.exports = router;




// https://web.telegram.org/a/#-1001429149596


// https://web.telegram.org/a/#-1001548920792