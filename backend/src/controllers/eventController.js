
const pool = require('../config/database');

// Convertir los nombres SQL a camelCase para React.
function formatEvent(row) {
    return {
        id: row.id,
        title: row.title,
        category: row.category,
        description: row.description,
        date: row.date,
        location: row.location,
        image: row.image
    };
}

// Listar todos los eventos.
async function getEvents(req, res) {
    try {
        const result = await pool.query(
            'SELECT * FROM events ORDER BY id ASC'
        );

        res.json(result.rows.map(formatEvent));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener eventos' });
    }
}

// Obtener un evento por ID.
async function getEventById(req, res) {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM events WHERE id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'Evento no encontrado'
            });
        }

        res.json(formatEvent(result.rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener el evento' });
    }
}

// Crear un evento.
async function createEvent(req, res) {
    try {
        const {
            title,
            category,
            description,
            date,
            location,
            image
        } = req.body;

        if (!title?.trim() || !category?.trim() ||
            !description?.trim() || !date?.trim() ||
            !location?.trim()) {
            return res.status(400).json({
                message: 'Completa todos los campos obligatorios'
            });
        }

        const result = await pool.query(
            `INSERT INTO events
                (title, category, description, date, location, image)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [
                title.trim(),
                category.trim(),
                description.trim(),
                date.trim(),
                location.trim(),
                image?.trim() || null
            ]
        );

        res.status(201).json({
            message: 'Evento creado correctamente',
            event: formatEvent(result.rows[0])
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear el evento' });
    }
}

// Actualizar un evento.
async function updateEvent(req, res) {
    try {
        const { id } = req.params;

        const {
            title,
            category,
            description,
            date,
            location,
            image
        } = req.body;

        if (!title?.trim() || !category?.trim() ||
            !description?.trim() || !date?.trim() ||
            !location?.trim()) {
            return res.status(400).json({
                message: 'Completa todos los campos obligatorios'
            });
        }

        const result = await pool.query(
            `UPDATE events
             SET title = $1,
                 category = $2,
                 description = $3,
                 date = $4,
                 location = $5,
                 image = $6
             WHERE id = $7
             RETURNING *`,
            [
                title.trim(),
                category.trim(),
                description.trim(),
                date.trim(),
                location.trim(),
                image?.trim() || null,
                id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'Evento no encontrado'
            });
        }

        res.json({
            message: 'Evento actualizado correctamente',
            event: formatEvent(result.rows[0])
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar el evento' });
    }
}

// Eliminar un evento.
async function deleteEvent(req, res) {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM events WHERE id = $1 RETURNING id',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'Evento no encontrado'
            });
        }

        res.json({
            message: 'Evento eliminado correctamente'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar el evento' });
    }
}

module.exports = {
    getEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
};
