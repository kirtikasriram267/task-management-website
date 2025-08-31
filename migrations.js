// Run this once (npm run migrate) to create the tasks table
const db = require('./db');


const createTable = `
CREATE TABLE IF NOT EXISTS tasks (
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
description TEXT,
completed INTEGER DEFAULT 0,
created_at TEXT DEFAULT (datetime('now','localtime'))
);
`;


db.run(createTable, (err) => {
if (err) {
console.error('Migration error:', err.message);
} else {
console.log('Tasks table created or already exists.');
}
db.close();
});