import { connectDB } from '../../lib/db.js'
import Venta from '../../models/Venta.js'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_secreta'

function getUser(req) {
  const h = req.headers.authorization || ''
  if (!h.startsWith('Bearer ')) return null
  try { return jwt.verify(h.split(' ')[1], JWT_SECRET) } catch { return null }
}

export default async function handler(req, res) {
  await connectDB()
  const user = getUser(req)
  if (!user || user.role !== 'admin') return res.status(401).json({ error: 'No autorizado' })
  if (req.method === 'GET') {
    const ventas = await Venta.find().sort({ fecha: -1 })
    return res.status(200).json(ventas)
  }
  res.setHeader('Allow', ['GET']); res.status(405).end()
}
