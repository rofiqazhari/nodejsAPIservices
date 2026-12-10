require('dotenv').config();

const appModule = require('./app');
const createApp = appModule.createApp || (() => appModule);

const port = Number(process.env.PORT || 3000);
const app = createApp();

app.listen(port, () => {
  console.log(`Repair API listening on port ${port}`);
});
