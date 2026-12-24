import mongoose from 'mongoose'

const settingsSchema = new mongoose.Schema(
  {
    // 0 = Domingo, 1 = Lunes, .., 6 = Sabado
    workingDays: {
      type: [Number],
      default: [],
    },
    startHour: {
      type: Number,
      default: 9,
      min: 0,
      max: 23,
    },
    endHour: {
      type: Number,
      default: 18,
      min: 1,
      max: 24,
    },
    depositType: {
      type: String,
      enum: ['fixed', 'percentage'],
      default: 'fixed', 
    },
    depositValue: {
      type: Number,
      default: 0,
      min: 0,
    },
    legalTerms: {
      type: String,
      default: '',
    },
    isConfigured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
)

export default mongoose.model('Settings', settingsSchema)
