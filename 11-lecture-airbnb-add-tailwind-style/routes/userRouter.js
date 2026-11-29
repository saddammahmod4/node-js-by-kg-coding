// Core Modules
const path = require('path');

// External Modules
const express = require('express');
const userRouter = express.Router();

// Local Moduels
const rootDir = require('../utils/pathUtil');

// Routes
userRouter.get('/', (req, res, next) => {
    // Old way to use root path
    // res.sendFile(path.join(__dirname, '../', 'views', 'home.html'));

    // Updated way to use root path, using rootDir local moduels
    res.sendFile(path.join(rootDir, 'views', 'home.html'));
});

module.exports = userRouter;