import mongoose from 'mongoose';
import Trip from '../models/trips.js';
import { validateTripPayload } from '../validators/trip.validation.js';

const serializeTrip = (trip) => ({
  id: trip._id.toString(),
  destination: trip.destination,
  startDate: trip.startDate.toISOString().slice(0, 10),
  endDate: trip.endDate.toISOString().slice(0, 10),
  travelers: trip.travelers,
  tripType: trip.tripType,
  ...(trip.budget !== undefined ? { budget: trip.budget } : {}),
  interests: trip.interests,
  vibe: trip.vibe,
  createdAt: trip.createdAt.toISOString(),
  updatedAt: trip.updatedAt.toISOString(),
});

export const createTrip = async (req, res) => {
  const validation = validateTripPayload(req.body);
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  try {
    const trip = await Trip.create({
      ...validation.data,
      ownerId: req.user.uid,
    });
    return res.status(201).json({ trip: serializeTrip(trip) });
  } catch (error) {
    console.error('Failed to save trip.', error);
    return res.status(500).json({ error: 'Unable to save trip right now.' });
  }
};

export const getTripById = async (req, res) => {
  const { tripId } = req.params;
  if (!mongoose.isValidObjectId(tripId)) {
    return res.status(404).json({ error: 'Trip not found.' });
  }

  try {
    const trip = await Trip.findOne({
      _id: tripId,
      ownerId: req.user.uid,
    }).exec();
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found.' });
    }
    return res.status(200).json({ trip: serializeTrip(trip) });
  } catch (error) {
    console.error('Failed to retrieve trip.', error);
    return res
      .status(500)
      .json({ error: 'Unable to retrieve trip right now.' });
  }
};
