// External Modules
const express = require('express');
const userRouter = express.Router();

// Local Moduels
const homesController = require('../controllers/homes');

// Routes
userRouter.get('/', homesController.getHomes);

module.exports = userRouter;