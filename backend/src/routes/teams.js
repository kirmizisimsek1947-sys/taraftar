const express = require('express');
const router = express.Router();
const teamsController = require('../controllers/teamsController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Herkese açık
router.get('/', teamsController.getAllTeams);
router.get('/:id', teamsController.getTeam);

// Korumalı
router.post('/:id/follow', authMiddleware, teamsController.followTeam);

// Admin
router.post('/', authMiddleware, adminMiddleware, teamsController.createTeam);

module.exports = router;
