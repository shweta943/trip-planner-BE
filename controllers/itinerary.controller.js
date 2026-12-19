import mongoose from 'mongoose';
import Trip from '../models/trips.js';
import { generateItinerary } from '../services/itinerary.service.js';
import {
  getTripDayCount,
  MAX_ITINERARY_DAYS,
} from '../validators/itinerary.validation.js';
import { serializeItinerary } from '../utils/serializeItinerary.utils.js';

export const generateItineraryForTrip = async (req, res) => {
  const { tripId } = req.params;
  if (!mongoose.isValidObjectId(tripId)) {
    return res.status(404).json({ error: 'Trip not found.' });
  }

  let trip;
  try {
    trip = await Trip.findOne({ _id: tripId, ownerId: req.user.uid }).exec();
  } catch (error) {
    console.error('Failed to load trip for itinerary generation.', {
      name: error?.name ?? 'Error',
    });
    return res
      .status(500)
      .json({ error: 'Unable to load this trip right now.' });
  }

  if (!trip) return res.status(404).json({ error: 'Trip not found.' });

  if (trip.itinerary) {
    return res.status(200).json({
      itinerary: serializeItinerary(trip.itinerary),
      cached: true,
    });
  }

  if (getTripDayCount(trip) > MAX_ITINERARY_DAYS) {
    return res.status(422).json({
      error: 'Itinerary generation supports trips of up to 14 days.',
    });
  }

  let itinerary;
  try {
    itinerary = await generateItinerary(trip);
  } catch (error) {
    console.error('Gemini itinerary generation failed.', {
      name: error?.name ?? 'Error',
    });
    return res.status(502).json({
      error: 'Unable to generate an itinerary right now. Please try again.',
    });
  }

  trip.itinerary = { generatedAt: new Date(), days: itinerary.days };

  try {
    await trip.save();
  } catch (error) {
    console.error('Failed to save generated itinerary.', {
      name: error?.name ?? 'Error',
    });
    return res.status(500).json({
      error: 'The itinerary was generated but could not be saved.',
    });
  }

  return res.status(201).json({
    itinerary: serializeItinerary(trip.itinerary),
    cached: false,
  });
};
