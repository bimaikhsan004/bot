
var express = require('express');
var router = express.Router({mergeParams: true});
const puppeteer = require('puppeteer');
const fs = require('fs');
const { route } = require('.');
const agents = require('./agents');
const Swal = require('sweetalert2');


router.get('/', function(req, res, next) {
   
  (async () => {
    const browser = await puppeteer.launch({ headless: false,userDataDir: '/tmp/myChromeSession' });
    const page = await browser.newPage();
    await page.goto( 'https://web.telegram.org/a/' );
    
  })();
  
});
router.get('/closebrowser', function(req, res, next) {
   
  (async () => {
    const browser = await puppeteer.launch({ headless: false,userDataDir: '/tmp/myChromeSession' });
    await browser.close(); 
    res.redirect('/');
  })();
  
});


module.exports = router;
