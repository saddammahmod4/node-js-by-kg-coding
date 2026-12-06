// Inbuilt modules
const db = require('../utils/databaseUtil');

module.exports = class Home {
    constructor(id, houseName, price, location, rating, photoUrl, description) {
        this.id              = id;
        this.houseName       = houseName;
        this.price           = price;
        this.location        = location;
        this.rating          = rating;
        this.photoUrl        = photoUrl;
        this.description     = description;
    }

    save() {
        if (this.id) {
            // Update existing home
            return db.execute(
                'UPDATE homes SET houseName = ?, price = ?, location = ?, rating = ?, photoUrl = ?, description = ? WHERE id = ?',
                [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description, this.id]
            );
        } else {
            // Insert new home
            return db.execute(
                'INSERT INTO homes (houseName, price, location, rating, photoUrl, description) VALUES (?, ?, ?, ?, ?, ?)',
                [this.houseName, this.price, this.location, this.rating, this.photoUrl, this.description]
            );
        }
    }

    static fetchAllHomes() {
        return db.execute('SELECT * FROM homes');
    }

    static findById(homeId, callback) {
        return db.execute('SELECT * FROM homes WHERE id = ?', [homeId]);
    }

    static deleteById(homeId, callback) {
        return db.execute('DELETE FROM homes WHERE id = ?', [homeId]);
    }
}