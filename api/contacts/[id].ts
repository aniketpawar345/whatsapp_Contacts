import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database(join(process.cwd(), 'contacts.db'));

export default function handler(req, res) {
    const { id } = req.query;
    const { method } = req;

    if (!id) {
        return res.status(400).json({ error: 'ID is required' });
    }

    try {
        if (method === 'PUT') {
            const { name, phone } = req.body;
            db.prepare('UPDATE contacts SET name = ?, phone = ? WHERE id = ?').run(name, phone, id);
            return res.status(200).json({ success: true });
        }

        if (method === 'DELETE') {
            db.prepare('DELETE FROM contacts WHERE id = ?').run(id);
            return res.status(200).json({ success: true });
        }

        res.setHeader('Allow', ['PUT', 'DELETE']);
        res.status(405).end(`Method ${method} Not Allowed`);
    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ error: error.message });
    }
}
