const express = require('express');
const cors = require('cors');
const knex = require('knex')(require('./knexfile').development);
const Joi = require('joi');

const app = express();
app.use(cors());
app.use(express.json());

// Esquema de validación con Joi
const paisSchema = Joi.object({
  nombre: Joi.string().required(),
  continente: Joi.string().required(),
  poblacion: Joi.number().integer().required(),
});

// GET /api
app.get('/api', (req, res) => res.send('API de Países funcionando'));

// GET /api/salud
app.get('/api/salud', async (req, res) => {
  try {
    await knex.raw('SELECT 1');
    res.json({ status: 'OK', db: 'Conectada' });
  } catch (error) {
    res.status(503).json({ status: 'Error', db: 'No disponible' });
  }
});

// GET /api/pais
app.get('/api/pais', async (req, res) => {
  try {
    const paises = await knex('paises').select('*');
    res.json(paises);
  } catch (error) {
    res.status(503).json({ error: 'Base de datos no disponible' });
  }
});

// GET /api/pais/:id
app.get('/api/pais/:id', async (req, res) => {
  try {
    const pais = await knex('paises').where({ id: req.params.id }).first();
    if (!pais) return res.status(404).json({ error: 'País no encontrado' });
    res.json(pais);
  } catch (error) {
    res.status(503).json({ error: 'Base de datos no disponible' });
  }
});

// POST /api/pais
app.post('/api/pais', async (req, res) => {
  const { error } = paisSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const [id] = await knex('paises').insert(req.body);
    res.status(201).json({ id, ...req.body });
  } catch (error) {
    res.status(503).json({ error: 'Base de datos no disponible' });
  }
});

// PUT /api/pais/:id
app.put('/api/pais/:id', async (req, res) => {
  const { error } = paisSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const updated = await knex('paises').where({ id: req.params.id }).update(req.body);
    if (!updated) return res.status(404).json({ error: 'País no encontrado' });
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(503).json({ error: 'Base de datos no disponible' });
  }
});

// DELETE /api/pais/:id
app.delete('/api/pais/:id', async (req, res) => {
  try {
    const deleted = await knex('paises').where({ id: req.params.id }).del();
    if (!deleted) return res.status(404).json({ error: 'País no encontrado' });
    res.json({ message: 'País eliminado' });
  } catch (error) {
    res.status(503).json({ error: 'Base de datos no disponible' });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend en puerto ${PORT}`));
