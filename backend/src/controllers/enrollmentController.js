
const pool = require('../config/database');

const formatEnrollment = (row) => ({
    id: row.id,
    participantId: row.participant_id,
    eventId: row.event_id,
    registrationDate: row.registration_date,
    participant: {
        firstName: row.first_name,
        lastName: row.last_name,
        email: row.email
    },
    event: {
        title: row.event_title,
        category: row.event_category,
        description: row.event_description,
        date: row.event_date,
        location: row.event_location,
        image: row.event_image
    }
});

const getEnrollments = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                en.*,
                p.first_name,
                p.last_name,
                p.email,
                e.title AS event_title,
                e.category AS event_category,
                e.description AS event_description,
                e.date AS event_date,
                e.location AS event_location,
                e.image AS event_image
            FROM enrollments en
            INNER JOIN participants p ON p.id = en.participant_id
            INNER JOIN events e ON e.id = en.event_id
            ORDER BY en.registration_date DESC
        `);

        res.json(result.rows.map(formatEnrollment));
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error al obtener inscripciones'
        });
    }
};

const getEnrollmentsByParticipant = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                en.*,
                p.first_name,
                p.last_name,
                p.email,
                e.title AS event_title,
                e.category AS event_category,
                e.description AS event_description,
                e.date AS event_date,
                e.location AS event_location,
                e.image AS event_image
            FROM enrollments en
            INNER JOIN participants p ON p.id = en.participant_id
            INNER JOIN events e ON e.id = en.event_id
            WHERE en.participant_id = $1
            ORDER BY en.registration_date DESC
        `, [req.params.participantId]);

        res.json(result.rows.map(formatEnrollment));
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error al consultar inscripciones'
        });
    }
};

const createEnrollment = async (req, res) => {
    try {
        const { participantId, eventId } = req.body;

        if (
            !Number.isInteger(Number(participantId)) ||
            !Number.isInteger(Number(eventId)) ||
            Number(participantId) <= 0 ||
            Number(eventId) <= 0
        ) {
            return res.status(400).json({
                message: 'participantId y eventId deben ser identificadores válidos'
            });
        }

        const result = await pool.query(`
            INSERT INTO enrollments (participant_id, event_id)
            VALUES ($1, $2)
            RETURNING *
        `, [participantId, eventId]);

        res.status(201).json({
            id: result.rows[0].id,
            participantId: result.rows[0].participant_id,
            eventId: result.rows[0].event_id,
            registrationDate: result.rows[0].registration_date
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'El participante ya está inscrito en este evento'
            });
        }

        if (error.code === '23503') {
            return res.status(404).json({
                message: 'El participante o evento no existe'
            });
        }

        console.error(error);
        res.status(500).json({
            message: 'Error al registrar inscripción'
        });
    }
};

const deleteEnrollment = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM enrollments WHERE id = $1 RETURNING id',
            [req.params.id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: 'Inscripción no encontrada'
            });
        }

        res.json({
            message: 'Inscripción cancelada correctamente'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Error al cancelar inscripción'
        });
    }
};

module.exports = {
    getEnrollments,
    getEnrollmentsByParticipant,
    createEnrollment,
    deleteEnrollment
};