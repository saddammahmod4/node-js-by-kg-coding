// Core Moduels
const fs = require('fs');
const path = require('path');

// Local Moduels
const pathDir = require('../utils/pathUtil');
const filePath = path.join(pathDir, 'data', 'homes.json');

module.exports = class Home {
    constructor(houseName, price, location, rating, photoUrl, description) {
        this.houseName       = houseName,
        this.price           = price,
        this.location        = location,
        this.rating          = rating,
        this.photoUrl        = photoUrl,
        this.description     = description
    }

    save() {
        this.id = Math.random();    // Generate a random id for the home object
        Home.fetchAllHomes((registeredHomes) => {
            registeredHomes.push(this)
            const homeDataPath = path.join(pathDir, 'data', 'homes.json');
            fs.writeFile(homeDataPath, JSON.stringify(registeredHomes), error => {
                console.log('File writing Concluded', error);
            });
        })
    }

    static fetchAllHomes(callback) {
        fs.readFile(filePath, (err, data) => {
            callback(!err ? JSON.parse(data) : []);
        });
    }

    static findById(homeId, callback) {
        this.fetchAllHomes((homes) => {
            const home = homes.find(home => home.id === homeId);
            callback(home);
        });
    }
}