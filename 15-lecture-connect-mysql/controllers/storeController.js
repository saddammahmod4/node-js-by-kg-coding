const Favourite = require("../models/favourite");
const Home = require("../models/home");

exports.getIndex = (req, res, next) => {
    Home.fetchAllHomes().then(([registeredHomes]) => {
        res.render('store/index', {
            registeredHomes: registeredHomes,
            pageTitle: 'airbnb Home',
            currentPage: 'index'
        });
    }).catch(err => {
        console.log('Error while fetching homes', err);
    });
}

exports.getHomes = (req, res, next) => {
    Home.fetchAllHomes().then(([registeredHomes]) => {
        res.render('store/home-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'Homes List',
            currentPage: 'homes'
        })
    }).catch(err => {
        console.log('Error while fetching homes', err);
    });
}

exports.getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log('homeId', homeId);
    Home.findById(homeId).then(([homes]) => {
        const home = homes[0];
        if (!home) {
            console.log('Home not found', homeId);
            res.redirect('/homes');
        } else {
            res.render('store/home-detail', {
                home: home,
                pageTitle: 'Home Detail',
                currentPage: 'home'
            })
        }
    })
}

exports.getFavouriteList = (req, res, next) => {
    Favourite.getFavourites(favourite => {
        Home.fetchAllHomes().then(([registeredHomes]) => {
            const favouriteHomes = registeredHomes.filter(home => favourite.includes(home.id));
            res.render('store/favourite-list', {
                favouriteHomes: favouriteHomes,
                pageTitle: 'My Favourite List',
                currentPage: 'favourites'
            })
        }).catch(err => {
            console.log('Error while fetching homes', err);
        });
    });
}

exports.postAddToFavourite = (req, res, next) => {
    Favourite.addToFavourite(req.body.homeId, error => {
        if (error) {
            console.log('Error while marking favourite', error);
        }
        res.redirect("/favourites");
    })
}

exports.postRemoveFromFavourite = (req, res, next) => {
    const homeId = req.params.homeId;

    Favourite.deleteById(homeId, error => {
        if (error) {
            console.log('Error while removing from favourites', error);
        }
        res.redirect("/favourites");
    });
}

const bookings = [
    {
        id: 1,
        houseName: "Luxury Beach House",
        photoUrl: "https://images.unsplash.com/photo-...",
        location: "Goa, India",
        checkIn: "10 Dec 2026",
        checkOut: "15 Dec 2026",
        guests: 2,
        totalPrice: 15000,
        status: "Confirmed"
    }
];

exports.getBookings = (req, res, next) => {
    res.render('store/bookings', {
        bookings,
        pageTitle: 'My Bookings',
        currentPage: 'Bookings'
    })
}