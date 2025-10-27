import { connectDB } from '../../lib/db.js'
import Usuario from '../../models/Usuario.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_secreta'

export default async function handler(req, res) {
  await connectDB()
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  const user = await Usuario.findOne({ email })
  if (!user) return res.status(401).json({ error: 'Credenciales inválidas' })
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return res.status(401).json({ error: 'Credenciales inválidas' })
  if (user.role !== 'admin') return res.status(403).json({ error: 'No autorizado' })
  const token = jwt.sign({ userId: user._id, role: user.role, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
  res.status(200).json({ token })
}
