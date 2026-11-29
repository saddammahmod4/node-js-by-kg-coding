// Core Modules
const path = require('path');

// External Modules
const express = require('express');
const hostRouter = express.Router();

// Local Moduels
const rootDir = require('../utils/pathUtil');

// Route to add a home
hostRouter.get('/add-home', (req, res, next) => {
    res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
});


// Route to handle the form submission
hostRouter.post('/add-home', (req, res, next) => {
    res.sendFile(path.join(__dirname, '../', 'views', 'homeAdded.html'));
});

module.exports = hostRouter;