// Core Modules
const path = require('path');

// External Modules
const express = require('express');
const hostRouter = express.Router();

// Local Moduels
const rootDir = require('../utils/pathUtil');

// Route to add a home
hostRouter.get('/add-home', (req, res, next) => {
    res.render('addHome', {pageTitle: 'Add Home to airbnb'});
});

const registeredHomes = [];

// Route to handle the form submission
hostRouter.post('/add-home', (req, res, next) => {
    console.log("req body:", req.body);
    registeredHomes.push({houseName: req.body.houseName});
    res.render('homeAdded', {pageTitle: 'Home added successfully'});
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;