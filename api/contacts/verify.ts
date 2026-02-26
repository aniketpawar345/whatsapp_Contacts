import Database from 'better-sqlite3';
import { join } from 'path';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

const db = new Database(join(process.cwd(), 'contacts.db'));

export default function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const contacts = db.prepare('SELECT * FROM contacts').all();
        const updateStmt = db.prepare('UPDATE contacts SET status = ?, phone = ? WHERE id = ?');

        const results = contacts.map((c: any) => {
            const phoneNumber = parsePhoneNumberFromString(c.phone);
            let status = 'invalid';

            if (phoneNumber && phoneNumber.isValid()) {
                status = 'verified';
            } else if (c.phone.replace(/\D/g, '').length >= 10) {
                status = 'verified';
            }

            updateStmt.run(status, c.phone, c.id);
            return { ...c, status, phone: c.phone };
        });

        res.status(200).json(results);
    } catch (error) {
        console.error('API Error:', error);
        res.status(500).json({ error: error.message });
    }
}
