var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// ブログの一覧・投稿・検索を扱うルーターを読み込む
var indexRouter = require('./routes/index');

var app = express();

// viewsフォルダにあるEJSを使ってHTMLを作る
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// リクエストと応答ステータスをターミナルに表示する
app.use(logger('dev'));
app.use(express.json());

// 投稿・検索フォームから送られた値をreq.bodyに入れる
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// publicフォルダにあるCSSなどをブラウザに配信する
app.use(express.static(path.join(__dirname, 'public')));

// GET /、POST /posts、POST /searchを扱うルーターを登録する
app.use('/', indexRouter);
// ここを分けて書いていった方がわかりやすい

// 対応するルートが見つからなければ404をエラー処理に渡す
app.use(function(req, res, next) {
  next(createError(404));
});

// エラー時はviews/error.ejsで画面を作って返す
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

// bin/wwwから使えるようにExpressアプリを公開する
module.exports = app;