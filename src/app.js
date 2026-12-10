const express = require('express');
const pool = require('./config/database');
const TaskRepository = require('./repositories/taskRepository');
const TaskService = require('./services/taskService');
const TaskController = require('./controllers/taskController');
const createTaskRouter = require('./routes/taskRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

function createApp(overrides = {}) {
  const app = express();

  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  app.use(express.json());

  const poolOverride = overrides.pool || pool;
  const repository = overrides.repository || new TaskRepository(poolOverride);
  const service = overrides.service || new TaskService(repository);
  const controller = overrides.controller || new TaskController(service);

  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

  app.use(createTaskRouter(controller));
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

const app = createApp();
module.exports = app;
module.exports.createApp = createApp;

