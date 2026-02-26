const Database = require('better-sqlite3');
const db = new Database('contacts.db');
const count = db.prepare('SELECT COUNT(*) as count FROM contacts').get().count;
console.log('Contacts count:', count);
db.close();
