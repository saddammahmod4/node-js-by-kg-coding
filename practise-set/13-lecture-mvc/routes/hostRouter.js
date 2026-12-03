// External Modules
const express = require('express');
const hostRouter = express.Router();

// Local Moduels
const hostController = require('../controllers/hostController');

// Route
hostRouter.get('/add-home', hostController.getAddHome);
hostRouter.post('/add-home', hostController.postAddHome);
hostRouter.get('/host-home-list', hostController.getHostHomes);

module.exports = hostRouter;