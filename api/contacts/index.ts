import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database(join(process.cwd(), 'contacts.db'));

// Ensure table exists
db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id TEXT PRIMARY KEY,
    name TEXT,
    phone TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default function handler(req, res) {
    const { method } = req;

    try {
        if (method === 'GET') {
            const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at ASC').all();
            return res.status(200).json(contacts);
        }

        if (method === 'POST') {
            const { id, name, phone } = req.body;
            db.prepare('INSERT INTO contacts (id, name, phone) VALUES (?, ?, ?)').run(id, name, phone);
            return res.status(200).json({ success: true });
        }

        if (method === 'DELETE') {
            db.prepare('DELETE FROM contacts').run();
            return res.status(200).json({ success: true });
        }

        res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
        res.status(405).end(`Method ${method} Not Allowed`);
    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ error: error.message });
    }
}
