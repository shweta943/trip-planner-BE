import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    timeOfDay: {
      type: String,
      required: true,
      enum: ['Morning', 'Afternoon', 'Evening'],
    },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 240 },
    location: { type: String, trim: true, maxlength: 100, default: '' },
  },
  { _id: false }
);

const itineraryDaySchema = new mongoose.Schema(
  {
    dayNumber: { type: Number, required: true, min: 1, max: 14 },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    title: { type: String, required: true, trim: true, maxlength: 100 },
    activities: {
      type: [activitySchema],
      validate: (items) => items.length >= 1 && items.length <= 2,
    },
  },
  { _id: false }
);

const itinerarySchema = new mongoose.Schema(
  {
    generatedAt: { type: Date, required: true },
    days: {
      type: [itineraryDaySchema],
      validate: (items) => items.length >= 1 && items.length <= 14,
    },
  },
  { _id: false }
);

const tripSchema = new mongoose.Schema(
  {
    ownerId: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    travelers: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      validate: Number.isInteger,
    },
    tripType: {
      type: String,
      required: true,
      enum: ['solo', 'couple', 'family', 'group'],
    },
    budget: { type: Number, min: 1000 },
    interests: { type: [String], default: [] },
    vibe: { type: String, default: '' },
    itinerary: { type: itinerarySchema, default: undefined },
  },
  { timestamps: true }
);

tripSchema.index({ ownerId: 1, createdAt: -1 });

const Trip = mongoose.models.Trip ?? mongoose.model('Trip', tripSchema);

export default Trip;
