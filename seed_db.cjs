const Database = require('better-sqlite3');
const db = new Database('contacts.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id TEXT PRIMARY KEY,
    name TEXT,
    phone TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.prepare('INSERT OR IGNORE INTO contacts (id, name, phone, status) VALUES (?, ?, ?, ?)').run(
    'seed-1', 'Sujal Hande', '919876543210', 'verified'
);
console.log('Seed contact added.');
db.close();
