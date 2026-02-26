import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database(join(process.cwd(), 'contacts.db'));

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const contacts = req.body;

        const deleteStmt = db.prepare('DELETE FROM contacts');
        const insertStmt = db.prepare('INSERT INTO contacts (id, name, phone, status) VALUES (?, ?, ?, ?)');

        const sync = db.transaction((data) => {
            deleteStmt.run();
            for (const contact of data) {
                insertStmt.run(contact.id, contact.name, contact.phone, contact.status || 'pending');
            }
        });

        sync(contacts);
        res.status(200).json({ success: true, count: contacts.length });
    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ error: error.message });
    }
}
