import { Schema, model, models } from 'mongoose'

export interface ICampaign {
  title: string
  description?: string
  goalAmount?: number
  collected?: number
  active?: boolean
  createdAt?: Date
  updatedAt?: Date
}

const CampaignSchema = new Schema<ICampaign>({
  title: { type: String, required: true },
  description: { type: String },
  goalAmount: { type: Number },
  collected: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true })

export default models.Campaign || model<ICampaign>('Campaign', CampaignSchema)
