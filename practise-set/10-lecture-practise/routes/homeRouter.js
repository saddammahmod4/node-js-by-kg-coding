// Core Modules
const path = require('path');

// External Moduels
const express = require('express');
const homeRouter = express.Router();

// Local Moduels
const rootDir = require('../utils/pathUtils');

homeRouter.get('/', (req, res, next) => {
    res.sendFile(path.join(rootDir, 'views', 'home.html'));
});

module.exports = homeRouter;