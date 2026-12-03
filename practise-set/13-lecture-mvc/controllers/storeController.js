const Home = require("../models/home");

exports.getIndex = (req, res, next) => {
    Home.fetchAllHomes((registeredHomes) =>
        res.render('store/index', {
            registeredHomes: registeredHomes,
            pageTitle: 'airbnb Home',
            currentPage: 'Index'
        })
    );
}

exports.getHomes = (req, res, next) => {
    Home.fetchAllHomes((registeredHomes) =>
        res.render('store/home-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'Homes List',
            currentPage: 'Homes'
        })
    );
}

exports.getFavouriteList = (req, res, next) => {
    Home.fetchAllHomes((registeredHomes) =>
        res.render('store/favourite-list', {
            registeredHomes: registeredHomes,
            pageTitle: 'My Favourite List',
            currentPage: 'Favourites'
        })
    );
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