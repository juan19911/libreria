const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// Conexión a la base de datos
const connection = mysql.createConnection({
  host: 'zephyr.proxy.rlwy.net',
  port: 20864,
  user: 'root',
  password: 'qNnuCPFNvcGIkemzZRHhuYbqvWRSDBPS',
  database: 'railway'
});

connection.connect((err) => {
  if (err) {
    console.log('Error al conectar a la BD:', err.message);
    return;
  }
  console.log('Conectado a MySQL!');
});

// GET - Obtener todos los libros
app.get('/libros', (req, res) => {
  connection.query('SELECT * FROM libros', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//busqeuda por titulo
app.get('/libros/buscar', (req, res) => {
  const { titulo } = req.query;
  if (!titulo) return res.status(400).json({ error: 'Falta el parámetro titulo' });
  connection.query(
    'SELECT * FROM libros WHERE titulo LIKE ?',
    [`%${titulo}%`],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// GET - Obtener un libro por ID
app.get('/libros/:id', (req, res) => {
  const { id } = req.params;
  connection.query('SELECT * FROM libros WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json(results[0]);
  });
});

// POST - Agregar un libro
app.post('/libros', (req, res) => {
  const { titulo, autor, precio, stock } = req.body;
  if (!titulo || !autor || !precio) {
    return res.status(400).json({ error: 'Titulo, autor y precio son obligatorios' });
  }
  connection.query(
    'INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)',
    [titulo, autor, precio, stock || 0],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ mensaje: 'Libro agregado', id: results.insertId });
    }
  );
});

// PUT - Modificar un libro
app.put('/libros/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, autor, precio, stock } = req.body;
  connection.query(
    'UPDATE libros SET titulo = ?, autor = ?, precio = ?, stock = ? WHERE id = ?',
    [titulo, autor, precio, stock, id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.affectedRows === 0) return res.status(404).json({ error: 'Libro no encontrado' });
      res.json({ mensaje: 'Libro actualizado' });
    }
  );
});

// DELETE - Eliminar un libro
app.delete('/libros/:id', (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM libros WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json({ mensaje: 'Libro eliminado' });
  });
});




//busqueda por autor
app.get('/libros/autor/:autor', (req, res) => {
  const { autor } = req.params;
  connection.query(
    'SELECT * FROM libros WHERE autor LIKE ?',
    [`%${autor}%`],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});