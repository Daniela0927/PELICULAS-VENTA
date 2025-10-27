import { connectDB } from '../lib/db.js'
import Usuario from '../models/Usuario.js'
import Producto from '../models/Producto.js'
import Venta from '../models/Venta.js'
import bcrypt from 'bcryptjs'

export default async function handler(req, res) {
  await connectDB()
  // solo en desarrollo
  try {
    await Usuario.deleteMany({})
    await Producto.deleteMany({})
    await Venta.deleteMany({})
    const hash = await bcrypt.hash('123456', 10)
    const admin = await Usuario.create({ email: 'admin@demo.com', password: hash, role: 'admin' })
    const cliente = await Usuario.create({ email: 'cliente@demo.com', password: hash, role: 'cliente' })
    const prods = await Producto.create([
      { nombre: 'Camisa', precio: 25, stock: 100 },
      { nombre: 'Pantalón', precio: 40, stock: 80 },
      { nombre: 'Gorra', precio: 12, stock: 200 }
    ])
    await Venta.create([{ items: [{ productId: prods[0]._id, nombre: prods[0].nombre, cantidad: 2, precio: prods[0].precio }], total: prods[0].precio*2, usuarioId: admin._id }])
    res.status(200).json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
}
