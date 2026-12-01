// External Modules
const express = require('express');
const hostRouter = express.Router();

// Local Moduels
const homesController = require('../controllers/homes');

// Route
hostRouter.get('/add-home', homesController.getAddHome);
hostRouter.post('/add-home', homesController.postAddHome);


exports.hostRouter = hostRouter;