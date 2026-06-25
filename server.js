const express = require('express');
const cors = require('cors');
const mariadb = require('mariadb');

const app = express();
app.use(cors());

const pool = mariadb.createPool({
  host: 'localhost',
  user: 'tu_usuario',
  password: 'tu_password',
  database: 'tu_bd',
  connectionLimit: 5
});

// Obtener tipos distintos
app.get('/api/types', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT DISTINCT type FROM pokemon_cards');
    res.json(rows.map(r => r.type));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener tipos' });
  } finally {
    if (conn) conn.end();
  }
});

// Obtener cartas, opcionalmente filtradas por tipo
app.get('/api/cards', async (req, res) => {
  const { type } = req.query;
  let conn;
  try {
    conn = await pool.getConnection();
    let rows;
    if (type) {
      rows = await conn.query(
        'SELECT id, name, image_url, type FROM pokemon_cards WHERE type = ?',
        [type]
      );
    } else {
      rows = await conn.query(
        'SELECT id, name, image_url, type FROM pokemon_cards'
      );
    }
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener cartas' });
  } finally {
    if (conn) conn.end();
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});