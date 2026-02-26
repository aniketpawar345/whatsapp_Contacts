const Database = require('better-sqlite3');
const db = new Database('contacts.db');
db.prepare('INSERT INTO contacts (id, name, phone, status) VALUES (?, ?, ?, ?)').run(
    'seed-1', 'Sujal Hande', '919876543210', 'verified'
);
console.log('Seed contact added.');
db.close();
