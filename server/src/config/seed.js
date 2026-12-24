import bcrypt from 'bcrypt'
import Admin from '../models/Admin.js'
import Settings from '../models/Settings.js'

const SALT_ROUNDS = 10

export async function seedInitialData() {
  const existingAdmin = await Admin.findOne()

  if (!existingAdmin) {
    const username = process.env.ADMIN_USERNAME
    const password = process.env.ADMIN_PASSWORD

    if (!username || !password) {
      throw new Error('Faltan ADMIN_USERNAME o ADMIN_PASWORD en el archivo .env')
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    await Admin.create({ username, passwordHash })
    console.log(`Administrador inicial creado: ${username}`)
  }

  const existingSettings = await Settings.findOne()

  if (!existingSettings) {
    await Settings.create({ isConfigured: false })
    console.log(`Configuracion inicial creada (isConfigure: false)`)
  }
}
