import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 100 },
  role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 120 },
  status: { type: String, enum: ['Applied', 'Assessment', 'Interview', 'Offered', 'Rejected'], default: 'Applied' },
  appliedDate: { type: Date, required: [true, 'Application date is required'] },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobUrl: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
