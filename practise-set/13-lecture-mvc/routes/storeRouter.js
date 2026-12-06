// External Modules
const express = require('express');
const storeRouter = express.Router();

// Local Moduels
const storeController = require('../controllers/storeController');

// Routes
storeRouter.get('/', storeController.getIndex);
storeRouter.get('/homes', storeController.getHomes);
storeRouter.get('/homes/:homeId', storeController.getHomeDetails);
storeRouter.get('/bookings', storeController.getBookings);
storeRouter.get('/favourites', storeController.getFavouriteList);
storeRouter.post('/favourites', storeController.postAddToFavourite);
storeRouter.post('/favourites/delete/:homeId', storeController.postRemoveFromFavourite);

module.exports = storeRouter;