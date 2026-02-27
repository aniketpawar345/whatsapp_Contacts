import db from '../lib/db';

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
