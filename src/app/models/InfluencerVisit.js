import mongoose from 'mongoose';

const influencerVisitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    instagramHandle: { type: String, required: true, trim: true },
    followersCount: { type: String, trim: true },
    preferredVisitDate: { type: String, required: true },
    preferredTimeSlot: { type: String, default: 'Afternoon (12 PM - 4 PM)' },
    notes: { type: String, trim: true },
    status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' },
  },
  { timestamps: true }
);

if (mongoose.models.InfluencerVisit) {
  delete mongoose.models.InfluencerVisit;
}

export default mongoose.model('InfluencerVisit', influencerVisitSchema);
