import mongoose from 'mongoose'

export async function connectDB(){
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('Falta definir MONGO_URI en el archivo .env')
  }

  await mongoose.connect(uri)
  console.log(`MongoDB conectado: ${mongoose.connection.name}`)
}

