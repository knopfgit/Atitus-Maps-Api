const express = require('express');
const router = express.Router();
const db = require('../database');
const auth = require('../middleware/auth');

router.get('/', auth, (req, res) => {
  const points = db.prepare('SELECT * FROM points WHERE user_id = ?').all(req.userId);
  return res.json(points);
});

router.post('/', auth, (req, res) => {
  const { descricao, latitude, longitude } = req.body;
  if (!descricao || latitude == null || longitude == null)
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });

  const result = db.prepare(
    'INSERT INTO points (user_id, descricao, latitude, longitude) VALUES (?, ?, ?, ?)'
  ).run(req.userId, descricao, latitude, longitude);

  return res.status(201).json({ id: result.lastInsertRowid, descricao, latitude, longitude });
});

module.exports = router;