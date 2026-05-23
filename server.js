const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS peliculas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT,
      genero TEXT,
      anio TEXT,
      imagen TEXT,
      trailer TEXT
    )
  `);
});

// Obtener películas
app.get('/peliculas', (req, res) => {
  db.all('SELECT * FROM peliculas', [], (err, rows) => {
    res.json(rows);
  });
});

// Agregar película
app.post('/peliculas', (req, res) => {
  const { titulo, genero, anio, imagen, trailer } = req.body;

  db.run(
    'INSERT INTO peliculas (titulo, genero, anio, imagen, trailer) VALUES (?, ?, ?, ?, ?)',
    [titulo, genero, anio, imagen, trailer],
    function(err) {
      res.json({ id: this.lastID });
    }
  );
});

// Editar película
app.put('/peliculas/:id', (req, res) => {
  const { titulo, genero, anio, imagen, trailer } = req.body;

  db.run(
    `UPDATE peliculas 
     SET titulo=?, genero=?, anio=?, imagen=?, trailer=? 
     WHERE id=?`,
    [titulo, genero, anio, imagen, trailer, req.params.id],
    () => {
      res.json({ mensaje: 'Película actualizada' });
    }
  );
});

// Eliminar película
app.delete('/peliculas/:id', (req, res) => {
  db.run('DELETE FROM peliculas WHERE id=?', [req.params.id], () => {
    res.json({ mensaje: 'Película eliminada' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});