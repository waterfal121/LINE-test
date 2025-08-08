import express from 'express';
const app = express();

app.use(express.json());

app.get('/webhook', (req, res) => {
  res.status(200).send('LINE webhook testing server is running!');
});

app.post('/webhook', (req, res) => {
  console.dir(req.body, { depth: null });
  console.log('收到 LINE Webhook 事件：', req.body);

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log('伺服器啟動於 http://localhost:3000');
});
