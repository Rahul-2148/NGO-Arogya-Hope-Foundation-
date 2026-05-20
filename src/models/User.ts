import { Schema, model, models } from 'mongoose'

export type Role = 'USER' | 'TEAM_MEMBER' | 'ADMIN' | 'SUPER_ADMIN' | 'DEVELOPER'

export interface IUser {
  email: string
  password: string
  name?: string
  role: Role
  createdAt?: Date
  updatedAt?: Date
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  name: { type: String },
  role: { type: String, enum: ['USER','TEAM_MEMBER','ADMIN','SUPER_ADMIN','DEVELOPER'], default: 'USER' },
}, { timestamps: true })

export default models.User || model<IUser>('User', UserSchema)
