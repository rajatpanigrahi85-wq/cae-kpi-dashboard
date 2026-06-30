const express = require('express');
const { query } = require('../db');

const router = express.Router();

// Get all files with activity
router.get('/', async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        f.id,
        f.path,
        f.name,
        COUNT(DISTINCT wlf.work_log_id) as total_sessions,
        COUNT(DISTINCT wl.user_id) as unique_contributors,
        COALESCE(SUM(wlf.time_spent_minutes), 0) as total_time_minutes,
        MAX(wl.created_at) as last_worked_on
      FROM files f
      LEFT JOIN work_log_files wlf ON f.id = wlf.file_id
      LEFT JOIN work_logs wl ON wlf.work_log_id = wl.id
      GROUP BY f.id, f.path, f.name
      ORDER BY last_worked_on DESC NULLS LAST
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get file details
router.get('/:id', async (req, res) => {
  try {
    const fileResult = await query(
      'SELECT * FROM files WHERE id = $1',
      [req.params.id]
    );

    if (fileResult.rows.length === 0) {
      return res.status(404).json({ error: 'File not found' });
    }

    const activityResult = await query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(*) as session_count,
        COALESCE(SUM(wlf.time_spent_minutes), 0) as total_time_minutes,
        MAX(wl.created_at) as last_worked
      FROM work_logs wl
      JOIN work_log_files wlf ON wl.id = wlf.work_log_id
      JOIN users u ON wl.user_id = u.id
      WHERE wlf.file_id = $1
      GROUP BY u.id, u.name, u.email
      ORDER BY total_time_minutes DESC
    `, [req.params.id]);

    res.json({
      ...fileResult.rows[0],
      contributors: activityResult.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
