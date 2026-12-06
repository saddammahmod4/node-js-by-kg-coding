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
        Home.fetchAllHomes((registeredHomes) => {
            // If the home object has an id, it means we are editing an existing home, so we need to update it in the array. Otherwise, we are adding a new home, so we need to generate a random id and push it to the array.
            if (this.id) {
                registeredHomes = registeredHomes.map(home => home.id === this.id ? this : home);
            } else {    // If the home object does not have an id, it means we are adding a new home, so we need to generate a random id and push it to the array.
                this.id = Math.floor(Math.random() * 1000) + 1;    // Generate a random id for the home object
                registeredHomes.push(this)
            }
            fs.writeFile(filePath, JSON.stringify(registeredHomes), error => {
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

    static deleteById(homeId, callback) {
        this.fetchAllHomes((homes) => {
            const updatedHomes = homes.filter(home => home.id !== homeId);
            console.log('Updated Homes after deletion:', updatedHomes);
            fs.writeFile(filePath, JSON.stringify(updatedHomes), callback);
        });
    }
}