
const express = require('express');
const router = express.Router();

const {
    getEnrollments,
    getEnrollmentsByParticipant,
    createEnrollment,
    deleteEnrollment
} = require('../controllers/enrollmentController');

router.get('/', getEnrollments);
router.get('/participant/:participantId', getEnrollmentsByParticipant);
router.post('/', createEnrollment);
router.delete('/:id', deleteEnrollment);

module.exports = router;
