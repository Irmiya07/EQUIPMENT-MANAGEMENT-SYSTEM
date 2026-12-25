import mongoose from 'mongoose';

export const STATUSES = ['Available', 'In Use', 'Maintenance'];

const equipmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    type: { type: String, required: true, trim: true, maxlength: 60 },
    status: { type: String, enum: STATUSES, default: 'Available' },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

equipmentSchema.index({ createdBy: 1, updatedAt: -1 });
equipmentSchema.index({ createdBy: 1, status: 1, type: 1 });

export default mongoose.model('Equipment', equipmentSchema);