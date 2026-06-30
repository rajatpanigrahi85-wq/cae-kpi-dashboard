const express = require('express');
const { query } = require('../db');

const router = express.Router();

// Create work log
router.post('/', async (req, res) => {
  try {
    const { files, status, notes } = req.body;
    const userId = req.user.id;

    const workLogResult = await query(
      'INSERT INTO work_logs (user_id, status, notes) VALUES ($1, $2, $3) RETURNING id, user_id, status, created_at',
      [userId, status, notes]
    );

    const workLogId = workLogResult.rows[0].id;

    // Add files to work log
    if (files && files.length > 0) {
      for (const file of files) {
        // Insert or get file
        const fileResult = await query(
          'INSERT INTO files (path, name) VALUES ($1, $2) ON CONFLICT (path) DO UPDATE SET path = EXCLUDED.path RETURNING id',
          [file.path, file.name || file.path]
        );
        const fileId = fileResult.rows[0].id;

        // Link file to work log
        await query(
          'INSERT INTO work_log_files (work_log_id, file_id, time_spent_minutes) VALUES ($1, $2, $3)',
          [workLogId, fileId, file.timeSpentMinutes || 0]
        );
      }
    }

    res.status(201).json(workLogResult.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get work logs
router.get('/', async (req, res) => {
  try {
    const { userId, startDate, endDate } = req.query;
    let sqlQuery = 'SELECT wl.*, u.name, u.email FROM work_logs wl JOIN users u ON wl.user_id = u.id WHERE 1=1';
    const params = [];

    if (userId) {
      sqlQuery += ' AND wl.user_id = $' + (params.length + 1);
      params.push(userId);
    }

    if (startDate) {
      sqlQuery += ' AND wl.created_at >= $' + (params.length + 1);
      params.push(startDate);
    }

    if (endDate) {
      sqlQuery += ' AND wl.created_at <= $' + (params.length + 1);
      params.push(endDate);
    }

    sqlQuery += ' ORDER BY wl.created_at DESC';

    const result = await query(sqlQuery, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get work log details with files
router.get('/:id', async (req, res) => {
  try {
    const workLogResult = await query(
      'SELECT * FROM work_logs WHERE id = $1',
      [req.params.id]
    );

    if (workLogResult.rows.length === 0) {
      return res.status(404).json({ error: 'Work log not found' });
    }

    const filesResult = await query(
      'SELECT f.*, wlf.time_spent_minutes FROM files f JOIN work_log_files wlf ON f.id = wlf.file_id WHERE wlf.work_log_id = $1',
      [req.params.id]
    );

    res.json({
      ...workLogResult.rows[0],
      files: filesResult.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
