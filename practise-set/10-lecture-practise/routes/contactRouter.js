// Core Modules
const path = require('path');

// External Moduels
const express = require('express');
const contactRouter = express.Router();

// Local Moduels
const rootDir = require('../utils/pathUtils');

contactRouter.get('/contact-us', (req, res, next) => {
    res.sendFile(path.join(rootDir, 'views', 'contact-us.html'));
});

contactRouter.post('/contact-us', (req, res, next) => {
    console.log('body', req.body);
    res.sendFile(path.join(rootDir, 'views', 'contact-success.html'));
});

module.exports = contactRouter;