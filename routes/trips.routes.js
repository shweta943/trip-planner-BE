import express from 'express';
import { createTrip, getTripById } from '../controllers/trips.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', auth, createTrip);
router.get('/:tripId', auth, getTripById);

export default router;
