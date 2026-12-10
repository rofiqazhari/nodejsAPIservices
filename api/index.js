require('dotenv').config();

const appModule = require('../src/app');
const createApp = appModule.createApp || (() => appModule);

module.exports = createApp();
