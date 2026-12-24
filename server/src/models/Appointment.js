import mongoose from 'mongoose'

const appointmentSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: true,
      trim: true,
    },
    clientEmail: {
      type: String,
      required: true,
      lowercase: true,
    },
    clientPhone: {
      type: String,
      required: true,
      trim: true, 
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    slot: {
      type: String,
      required: true,
      match: /^\d{2}:\d{2}$/,
    },
    acceptedTerms: {
      type: Boolean,
      required: true,
    },
    acceptedAt: {
      type: Date,
      required: true,
    },
    depositSnapshot: {
      type: {
        type: String,
        enum: ['fixed', 'percentage'],
        default: 'fixed',
      },
      value: {
        type: Number,
        default: 0,
      },
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true },
)

// Impide dos citas activas en la misma fecha y bloque horario
appointmentSchema.index(
  { date: 1, slot: 1},
  {
    unique: true,
    partialFilterExpression: { status: { $ne: 'cancelled'}},
  }
)

export default mongoose.model('Appointment', appointmentSchema)
