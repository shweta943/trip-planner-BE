import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    ownerId: {
      type: String,
      required: true,
      trim: true,
    },
    destination: {
      type: String,
      required: true,
      trim: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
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
    budget: {
      type: Number,
      min: 1000,
    },
    interests: {
      type: [String],
      default: [],
    },
    vibe: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Trip = mongoose.models.Trip ?? mongoose.model('Trip', tripSchema);

export default Trip;
