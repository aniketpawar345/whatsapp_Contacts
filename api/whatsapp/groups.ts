import db from '../lib/db';

export default function handler(req, res) {
  try {
    const groups = db.prepare("SELECT * FROM created_groups ORDER BY created_at DESC").all();
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
