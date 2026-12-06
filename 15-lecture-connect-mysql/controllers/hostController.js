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

    Home.findById(homeId).then(([homes]) => {
        const home = homes[0];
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
    Home.fetchAllHomes().then(([registeredHomes]) => {
        res.render('host/host-home-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'Host Homes List',
            currentPage: 'host-homes'
        })
    }).catch(err => {
        console.log('Error while fetching homes', err);
    });
}

exports.postAddHome = (req, res, next) => {
    const {houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(null, houseName, price, location, rating, photoUrl, description);

    home.save();

    res.redirect('/host/host-home-list');
}

exports.postEditHome = (req, res, next) => {
    const {id, houseName, price, location, rating, photoUrl, description} = req.body;
    const home = new Home(id, houseName, price, location, rating, photoUrl, description);
    home.save();

    res.redirect('/host/host-home-list');
}

exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log('Deleting home with id:', homeId);
    Home.deleteById(homeId).then(() => {
        res.redirect('/host/host-home-list');
    }).catch(err => {
        return res.status(500).send('Error deleting home');
    });
}