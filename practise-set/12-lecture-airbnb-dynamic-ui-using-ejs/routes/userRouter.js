// Core Modules
const path = require('path');

// External Modules
const express = require('express');
const userRouter = express.Router();

// Local Moduels
const { registeredHomes } = require('./hostRouter');

// Routes
userRouter.get('/', (req, res, next) => {
    console.log("registeredHomes", registeredHomes);
    res.render('home', {registeredHomes: registeredHomes, pageTitle: 'airbnb Home'});
});

module.exports = userRouter;