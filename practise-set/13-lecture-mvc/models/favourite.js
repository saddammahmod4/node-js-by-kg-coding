// Core Moduels
const fs = require('fs');
const path = require('path');

// Local Moduels
const pathDir = require('../utils/pathUtil');
const favouritesDataPath = path.join(pathDir, 'data', 'favourite.json');

module.exports = class Favourite {
    static addToFavourite(homeId, callback) {
        Favourite.getFavourites((favourites) => {
            if (favourites.includes(homeId)) {
                callback("Home is already marked favourite");
            } else {
                favourites.push(homeId);
                fs.writeFile(favouritesDataPath, JSON.stringify(favourites), callback);
            }
        })
    }

    static getFavourites(callback) {
        fs.readFile(favouritesDataPath, (err, data) => {
            callback(err || !data.length ? [] : JSON.parse(data));
        });
    }

    // static getFavourites(callback) {
    //     fs.readFile(favouritesDataPath, (err, data) => {
    //         callback(!err ? JSON.parse(data) : []);
    //     });
    // }
}