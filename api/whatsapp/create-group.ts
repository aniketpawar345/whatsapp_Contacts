import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database(join(process.cwd(), 'contacts.db'));

// Ensure created_groups table exists
db.exec(`
  CREATE TABLE IF NOT EXISTS created_groups (
    id TEXT PRIMARY KEY,
    name TEXT,
    participants_count INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { groupName } = req.body;
    if (!groupName) {
        return res.status(400).json({ error: 'Group name is required' });
    }

    try {
        const allContacts = db.prepare("SELECT phone FROM contacts").all();
        const gid = `mock-group-${Date.now()}`;
        const addedCount = allContacts.length;

        // Record the "created" group in the database
        db.prepare("INSERT INTO created_groups (id, name, participants_count) VALUES (?, ?, ?)")
            .run(gid, groupName, addedCount);

        res.status(200).json({
            success: true,
            gid,
            participantsCount: addedCount,
            message: "Group recorded (Mocked for Vercel deployment)"
        });
    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ error: error.message });
    }
}
