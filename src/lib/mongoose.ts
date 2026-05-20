import mongoose from 'mongoose'

const uri = process.env.MONGODB_URI || ''


declare global {
  var mongooseClient: { conn?: typeof mongoose; promise?: Promise<typeof mongoose> }
}

const cached = global.mongooseClient || (global.mongooseClient = {})

export async function connectToDatabase() {
  if (!uri) {
    throw new Error('Please define the MONGODB_URI environment variable')
  }

  if (cached.conn) return cached.conn
  if (!cached.promise) {
    cached.promise = mongoose.connect(uri).then((m) => m)
  }
  cached.conn = await cached.promise
  return cached.conn
}

export default mongoose
