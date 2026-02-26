const express = require('express');
const path = require('path');
const app = express();
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    const users = [
        'alpha', 'bravo', 'charlie', 'delta'
      ];
    res.render(path.resolve(__dirname, 'views/index.ejs'), { users: users });
});

// publicディレクトリ以下のファイルを静的ファイルとして配信
app.use('/static', express.static(path.join(__dirname, 'public')));

// GET '/' （トップ）アクセス時の挙動
app.get('/', (req, res) => {
  res.status(200).send('hello world\n');
});
const logMiddleware = (req, res, next) => {
    console.log(req.method, req.path);
    next();
  }
  
// ポート: 3000でサーバーを起動
app.listen(3000, () => {
  // サーバー起動後に呼び出されるCallback
  console.log('start listening');
});
// GET '/user/:id' に一致するGETの挙動
app.get('/user/:id', (req, res) => {
    // :idをreq.params.idとして受け取る
    res.status(200).send(req.params.id);
  });
// ルーティングとミドルウェア
app.get(
    '/',
    // 追加したミドルウェア
    (req, res, next) => {
      console.log(req.method, req.path)
      next()
    },
    // 元のミドルウェア
    (req, res) => {
      res.status(200).send('hello world\n')
    }
  )
  