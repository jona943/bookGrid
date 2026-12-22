import 'dotenv/config'
import app from './app.js'

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
  console.log(`servidor bookgrid corriendo en localhost en el puerto ${PORT}`)
})
