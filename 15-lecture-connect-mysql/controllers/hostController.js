const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
    res.render('host/edit-home', {
        pageTitle: 'Add Home to airbnb',
        currentPage: 'add-home',
        editing: false,
    });
}

exports.getEditHome = (req, res, next) => {
    const homeId = req.params.homeId;
    // query param is a string, so we need to check if it is equal to the string 'true'
    const editing = req.query.editing === 'true';   // Check if we are editing an existing home

    Home.findById(homeId, (home) => {
        if (!home) {
            return res.redirect('/host/host-home-list');
        }
        res.render('host/edit-home', {
            home: home,
            pageTitle: 'Edit Home',
            currentPage: 'host-homes',
            editing: editing,
        });
    });
}

exports.getHostHomes = (req, res, next) => {
    Home.fetchAllHomes((registeredHomes) =>
        res.render('host/host-home-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'Host Homes List',
            currentPage: 'host-homes'
        })
    );
}

exports.postAddHome = (req, res, next) => {
    const {houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description);

    home.save();

    res.render('/host/host-home-list');
}

exports.postEditHome = (req, res, next) => {
    const {id, houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl, description);
    home.id = id;

    home.save();

    res.render('/host/host-home-list');
}

exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log('Deleting home with id:', homeId);
    Home.deleteById(homeId, err => {
        if (err) {
            console.log('Error deleting home:', err);
            return res.status(500).send('Error deleting home');
        }
        res.redirect('/host/host-home-list');
    });
}