import Database from 'better-sqlite3';
import { join } from 'path';

let db: any;

try {
    // We try to open the database. On Vercel, this might be read-only or the module might fail to load.
    db = new Database(join(process.cwd(), 'contacts.db'), { readonly: false });
} catch (e: any) {
    console.warn('Database initialization failed (using memory mock):', e.message);
    // Provide a simple Mock interface for Vercel demo mode
    db = {
        _data: { contacts: [], groups: [] },
        prepare: (sql: string) => ({
            run: (...args: any[]) => { console.log('Mock DB Run:', sql); return { changes: 1 }; },
            all: () => {
                if (sql.includes('contacts')) return db._data.contacts;
                if (sql.includes('groups')) return db._data.groups;
                return [];
            },
            get: () => null
        }),
        exec: (sql: string) => { console.log('Mock DB Exec:', sql); },
        transaction: (fn: Function) => (data: any) => fn(data)
    };
}

// Ensure tables exist in either real or mock DB
db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id TEXT PRIMARY KEY,
    name TEXT,
    phone TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS created_groups (
    id TEXT PRIMARY KEY,
    name TEXT,
    participants_count INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
