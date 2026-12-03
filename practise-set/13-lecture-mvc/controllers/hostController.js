const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
    res.render('host/add-home', {
        pageTitle: 'Add Home to airbnb',
        currentPage: 'add-home',
    });
}

exports.getHostHomes = (req, res, next) => {
    console.log("here come");
    Home.fetchAllHomes((registeredHomes) =>
        res.render('host/host-home-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'Host Homes List',
            currentPage: 'host-homes'
        })
    );
}

exports.postAddHome = (req, res, next) => {
    console.log("req body:", req.body);

    const {houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description);

    home.save();

    res.render('host/home-added', {
        pageTitle: 'Home added successfully',
        currentPage: 'homeAdded'
    });
}