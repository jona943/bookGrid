import 'dotenv/config'
import app from './app.js'
import { connectDB } from './config/db.js'

const PORT = process.env.PORT || 4000

async function startServer() {
  try {
    await connectDB()
    app.listen(PORT, () =>{
      console.log(`Servidor bookGrid corriendo en http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Error al iniciar el servidor: ', error.message)
    process.exit(1)
  }
}

startServer()
