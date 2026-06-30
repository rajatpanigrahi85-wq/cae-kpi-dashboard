const express = require('express');
const { query } = require('../db');
const { authorize } = require('../middleware/auth');

const router = express.Router();

// Team summary KPIs
router.get('/team-summary', authorize(['manager']), async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        COUNT(DISTINCT u.id) as total_team_members,
        COUNT(DISTINCT wl.id) as total_work_logs_today,
        COUNT(DISTINCT f.id) as files_active_today,
        COALESCE(SUM(wlf.time_spent_minutes), 0) / 60.0 as total_hours_logged_today,
        COUNT(DISTINCT CASE WHEN wl.created_at::date = CURRENT_DATE THEN wl.user_id END) as active_members_today
      FROM users u
      LEFT JOIN work_logs wl ON u.id = wl.user_id AND wl.created_at::date = CURRENT_DATE
      LEFT JOIN work_log_files wlf ON wl.id = wlf.work_log_id
      LEFT JOIN files f ON wlf.file_id = f.id
      WHERE u.role = 'member'
    `);

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Individual performance
router.get('/individual/:memberId', authorize(['manager']), async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(wl.id) as total_logs,
        COUNT(DISTINCT f.id) as files_worked_on,
        COALESCE(SUM(wlf.time_spent_minutes), 0) / 60.0 as total_hours,
        COUNT(DISTINCT wl.created_at::date) as days_active,
        MAX(wl.created_at) as last_log_time
      FROM users u
      LEFT JOIN work_logs wl ON u.id = wl.user_id
      LEFT JOIN work_log_files wlf ON wl.id = wlf.work_log_id
      LEFT JOIN files f ON wlf.file_id = f.id
      WHERE u.id = $1
      GROUP BY u.id, u.name, u.email
    `, [req.params.memberId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Member not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// File activity breakdown
router.get('/file-activity', authorize(['manager']), async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        f.id,
        f.path,
        f.name,
        COUNT(DISTINCT wl.user_id) as unique_contributors,
        COUNT(wlf.id) as total_sessions,
        COALESCE(SUM(wlf.time_spent_minutes), 0) as total_time_minutes,
        MAX(wl.created_at) as last_worked_on
      FROM files f
      LEFT JOIN work_log_files wlf ON f.id = wlf.file_id
      LEFT JOIN work_logs wl ON wlf.work_log_id = wl.id
      WHERE wl.created_at::date >= CURRENT_DATE - INTERVAL '7 days'
      GROUP BY f.id, f.path, f.name
      ORDER BY total_time_minutes DESC
    `);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Daily report
router.get('/daily-report', authorize(['manager']), async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        wl.created_at::date as date,
        COUNT(DISTINCT u.id) as active_members,
        COUNT(DISTINCT wl.id) as total_logs,
        COUNT(DISTINCT f.id) as files_touched,
        COALESCE(SUM(wlf.time_spent_minutes), 0) / 60.0 as total_hours
      FROM work_logs wl
      JOIN users u ON wl.user_id = u.id
      LEFT JOIN work_log_files wlf ON wl.id = wlf.work_log_id
      LEFT JOIN files f ON wlf.file_id = f.id
      WHERE wl.created_at::date >= CURRENT_DATE - INTERVAL '30 days'
      GROUP BY wl.created_at::date
      ORDER BY date DESC
    `);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
