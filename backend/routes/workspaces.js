const express = require('express');
const { z } = require('zod');
const db = require('../db');

const router = express.Router();
const createSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(500).optional().default('')
});

router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, name, description, created_at, updated_at FROM projects WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.userId]
    );
    res.json({ workspaces: result.rows });
  } catch (error) {
    console.error('Workspace list error:', error.message);
    res.status(500).json({ error: 'Unable to load workspaces.' });
  }
});

router.post('/', async (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid workspace details.', details: parsed.error.flatten() });
  try {
    const result = await db.query(
      'INSERT INTO projects (user_id, name, description) VALUES ($1, $2, $3) RETURNING id, name, description, created_at',
      [req.user.userId, parsed.data.name, parsed.data.description]
    );
    res.status(201).json({ workspace: result.rows[0] });
  } catch (error) {
    console.error('Workspace create error:', error.message);
    res.status(500).json({ error: 'Unable to create workspace.' });
  }
});

module.exports = router;
