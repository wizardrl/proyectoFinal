
const pool = require('../config/database');

const formatParticipant = (row) => ({
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    career: row.career
});

const getParticipants = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM participants ORDER BY id ASC'
        );

        res.json(result.rows.map(formatParticipant));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener participantes' });
    }
};

const getParticipantById = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM participants WHERE id = $1',
            [req.params.id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Participante no encontrado' });
        }

        res.json(formatParticipant(result.rows[0]));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener participante' });
    }
};

const createParticipant = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, career } = req.body;

        if (!firstName?.trim() || !lastName?.trim() || !email?.trim()) {
            return res.status(400).json({
                message: 'Nombres, apellidos y correo son obligatorios'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const result = await pool.query(
            `INSERT INTO participants
            (first_name, last_name, email, phone, career)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                firstName.trim(),
                lastName.trim(),
                normalizedEmail,
                phone?.trim() || null,
                career?.trim() || null
            ]
        );

        res.status(201).json(formatParticipant(result.rows[0]));
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Ya existe un participante con ese correo'
            });
        }

        console.error(error);
        res.status(500).json({ message: 'Error al registrar participante' });
    }
};

const updateParticipant = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, career } = req.body;

        if (!firstName?.trim() || !lastName?.trim() || !email?.trim()) {
            return res.status(400).json({
                message: 'Nombres, apellidos y correo son obligatorios'
            });
        }

        const result = await pool.query(
            `UPDATE participants
             SET first_name = $1,
                 last_name = $2,
                 email = $3,
                 phone = $4,
                 career = $5
             WHERE id = $6
             RETURNING *`,
            [
                firstName.trim(),
                lastName.trim(),
                email.trim().toLowerCase(),
                phone?.trim() || null,
                career?.trim() || null,
                req.params.id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Participante no encontrado' });
        }

        res.json(formatParticipant(result.rows[0]));
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'El correo ya pertenece a otro participante'
            });
        }

        console.error(error);
        res.status(500).json({ message: 'Error al actualizar participante' });
    }
};

const deleteParticipant = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM participants WHERE id = $1 RETURNING id',
            [req.params.id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Participante no encontrado' });
        }

        res.json({ message: 'Participante eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar participante' });
    }
};

module.exports = {
    getParticipants,
    getParticipantById,
    createParticipant,
    updateParticipant,
    deleteParticipant
};
