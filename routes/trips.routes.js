import express from 'express';
import {
  createTrip,
  getSavedTrips,
  getTripById,
} from '../controllers/trips.controller.js';
import { generateItineraryForTrip } from '../controllers/itinerary.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/', auth, createTrip);
router.get('/', auth, getSavedTrips);
router.post('/:tripId/itinerary', auth, generateItineraryForTrip);
router.get('/:tripId', auth, getTripById);

export default router;
