const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'data.sqlite');


const db = new sqlite3.Database(dbPath, (err) => {
if (err) return console.error('Could not connect to DB', err);
console.log('Connected to SQLite database at', dbPath);
});


module.exports = db;