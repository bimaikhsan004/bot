var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var bodyParser = require("body-parser");
const agents = require('./routes/agents');


var botRouter = require('./routes/bot');
var botmultiRouter = require('./routes/botmulti');
var chatTextRouter = require('./routes/chattext');
var webtelegramRouter = require('./routes/webtelegram');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hjs');


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', botRouter);
app.use('/submit', botRouter);
app.use('/botmulti', botmultiRouter);
app.use('/botmulti/multisubmit', botmultiRouter);
app.use('/chattext',chatTextRouter)
app.use('/chattext/hapus',chatTextRouter)
app.use('/chattext/tambahchat',chatTextRouter)
app.use('/webtelegram',webtelegramRouter)
app.use('/webtelegram/closebrowser',webtelegramRouter)

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
