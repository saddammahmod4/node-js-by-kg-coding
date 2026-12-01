const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
    res.render('addHome', {
        pageTitle: 'Add Home to airbnb',
        currentPage: 'addHome',
    });
}

exports.postAddHome = (req, res, next) => {
    console.log("req body:", req.body);

    const {houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description);

    home.save();

    res.render('homeAdded', {
        pageTitle: 'Home added successfully',
        currentPage: 'homeAdded'
    });
}

exports.getHomes = (req, res, next) => {
    Home.fetchAllHomes((registeredHomes) =>
        res.render('home', {
            registeredHomes: registeredHomes,
            pageTitle: 'airbnb Home',
            currentPage: 'Home'
        })
    );
}