#!/usr/bin/env node
const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = os.hostname();

app.use(express.json());

const items = [];

app.get('/', (req, res) => {
  res.json({
    service: 'docker-node-api',
    host: HOST,
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      items: 'GET /items, POST /items',
    },
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', host: HOST, uptime: process.uptime().toFixed(0) });
});

app.get('/items', (req, res) => {
  res.json({ items, total: items.length });
});

app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });
  const item = { id: items.length + 1, name, host: HOST };
  items.push(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`docker-node-api running on port ${PORT} (host: ${HOST})`);
});
