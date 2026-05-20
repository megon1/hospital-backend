const express    = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');

// ─── RUTAS ────────────────────────────────────────────────────────────────────
const pacientesRouter    = require('./routes/pacientes');
const medicosRouter      = require('./routes/medicos');
const {
  departamentosRouter,
  citasRouter,
  salasRouter,
  camasRouter,
  tratamientosRouter,
  enfermerosRouter,
} = require('./routes/otros');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── MIDDLEWARES ──────────────────────────────────────────────────────────────
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ─── ENDPOINT DE SALUD ────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    ok: true,
    mensaje: 'Sistema de Gestión Hospitalaria — API corriendo',
    version: '1.0.0',
    endpoints: [
      'GET  /api/pacientes',
      'POST /api/pacientes',
      'GET  /api/pacientes/buscar?dni=xxx',
      'GET  /api/pacientes/:id',
      'PUT  /api/pacientes/:id',
      'DELETE /api/pacientes/:id',
      '---',
      'GET|POST|PUT|DELETE /api/medicos/:id?',
      'GET|POST|PUT|DELETE /api/departamentos/:id?',
      'GET|POST|PUT|DELETE /api/citas/:id?',
      'GET|POST|PUT|DELETE /api/salas/:id?',
      'GET|POST|PUT|DELETE /api/camas/:id?',
      'GET|POST|PUT|DELETE /api/tratamientos/:id?',
      'GET|POST|PUT|DELETE /api/enfermeros/:id?',
    ],
  });
});

// ─── REGISTRO DE RUTAS ────────────────────────────────────────────────────────
app.use('/api/pacientes',     pacientesRouter);
app.use('/api/medicos',       medicosRouter);
app.use('/api/departamentos', departamentosRouter);
app.use('/api/citas',         citasRouter);
app.use('/api/salas',         salasRouter);
app.use('/api/camas',         camasRouter);
app.use('/api/tratamientos',  tratamientosRouter);
app.use('/api/enfermeros',    enfermerosRouter);

// ─── MANEJO DE RUTAS NO ENCONTRADAS ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// ─── MANEJO DE ERRORES GLOBALES ───────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ ok: false, mensaje: 'Error interno del servidor', error: err.message });
});

// ─── SINCRONIZAR BD E INICIAR SERVIDOR ───────────────────────────────────────
sequelize.sync({ force: false }) // force: true recrea las tablas (¡borra datos!)
  .then(() => {
    console.log('✅ Base de datos sincronizada correctamente');
    app.listen(PORT, () => {
      console.log(`🏥 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error al sincronizar la base de datos:', err);
    process.exit(1);
  });

module.exports = app;
