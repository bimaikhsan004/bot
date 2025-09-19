var express = require('express');
var router = express.Router({mergeParams: true});
const agents = require('./agents');

/* GET home page. */
router.get('/',async function(req, res, next) {
    const allAgents = await agents.getAgents();
    res.render('chattext', { title: 'Chat Text' , allget : allAgents });
});

router.get('/hapus/:id',async function(req, res, next) {
    await agents.deleteAgent(req.params.id);
    res.redirect('/chattext');
});

router.post('/tambahchat',async function(req, res, next) {
    const chatText = req.body.chatText;
    await agents.addAgent(chatText);
    res.redirect('/chattext');
    
});



module.exports = router;
