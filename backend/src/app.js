
const express = require('express');
const cors = require('cors');
const pool = require('./config/database');

const app = express();

// Importar rutas
const eventRoutes = require('./routes/eventRoutes');
const participantRoutes = require('./routes/participantRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');

// Configuración de middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Registrar rutas
app.use('/api/events', eventRoutes);
app.use('/api/participants', participantRoutes);
app.use('/api/enrollments', enrollmentRoutes);
// Verificar API y conexión con PostgreSQL
app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                NOW() AS server_time,
                current_database() AS database
        `);

        res.status(200).json({
            status: 'OK',
            message: 'UniEventos API funcionando correctamente',
            database: result.rows[0].database,
            serverTime: result.rows[0].server_time
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: 'ERROR',
            message: 'Error de conexión con la base de datos'
        });
    }
});

module.exports = app;
