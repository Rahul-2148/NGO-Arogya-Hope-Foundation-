import { Schema, model, models } from 'mongoose'

export interface IDonation {
  userId: string
  campaignId?: string
  amount: number
  currency: string
  provider: 'razorpay' | 'stripe'
  providerPaymentId?: string
  status: 'pending' | 'succeeded' | 'failed'
  meta?: Record<string, unknown>
  createdAt?: Date
  updatedAt?: Date
}

const DonationSchema = new Schema<IDonation>({
  userId: { type: String, required: true, index: true },
  campaignId: { type: String, index: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  provider: { type: String, enum: ['razorpay','stripe'], required: true },
  providerPaymentId: { type: String },
  status: { type: String, enum: ['pending','succeeded','failed'], default: 'pending' },
  meta: { type: Schema.Types.Mixed },
}, { timestamps: true })

export default models.Donation || model<IDonation>('Donation', DonationSchema)
