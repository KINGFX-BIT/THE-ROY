import mongoose from 'mongoose';

const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide brand name'],
    unique: true,
    trim: true
  },
  logo: {
    type: String,
    required: [true, 'Please provide brand logo']
  },
  description: {
    type: String,
    required: [true, 'Please provide brand description']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Brand = mongoose.model('Brand', brandSchema);

export default Brand;
