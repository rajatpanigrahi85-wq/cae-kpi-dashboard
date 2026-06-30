const express = require('express');
const { query } = require('../db');
const { authorize } = require('../middleware/auth');

const router = express.Router();

// Get all team members
router.get('/', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, email, name, role, created_at FROM users ORDER BY name ASC'
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get team member by ID
router.get('/:id', async (req, res) => {
  try {
    const result = await query(
      'SELECT id, email, name, role, created_at FROM users WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new team member (Manager only)
router.post('/', authorize(['manager']), async (req, res) => {
  try {
    const { email, name, role } = req.body;
    const password = Math.random().toString(36).slice(-12);
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await query(
      'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role',
      [email, hashedPassword, name, role || 'member']
    );

    res.status(201).json({
      user: result.rows[0],
      temporaryPassword: password,
      message: 'Please share the temporary password securely with the user'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
