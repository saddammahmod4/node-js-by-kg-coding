// External Modules
const express = require('express');
const storeRouter = express.Router();

// Local Moduels
const storeController = require('../controllers/storeController');

// Routes
storeRouter.get('/', storeController.getIndex);
storeRouter.get('/homes', storeController.getHomes);
storeRouter.get('/bookings', storeController.getBookings);
storeRouter.get('/favourites', storeController.getFavouriteList);

module.exports = storeRouter;