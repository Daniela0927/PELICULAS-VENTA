import React, { useState, useEffect } from 'react'
const API_ADMIN = 'https://api-parcialventas.vercel.app/api/admin'

function isDesktop(){ if (typeof window === 'undefined') return true; return window.innerWidth > 768 }

export default function App(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(null)
  const [productos, setProductos] = useState([])

  useEffect(()=>{ if (token) fetchProductos() }, [token])

  if (!isDesktop()) return <div style={{padding:20}}>El panel de administración solo está disponible en escritorio.</div>

  const login = async (e)=>{
    e.preventDefault()
    const r = await fetch(API_ADMIN + '/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) })
    if (r.ok){ const d = await r.json(); setToken(d.token) } else alert('Error de login')
  }

  const fetchProductos = async ()=>{
    if (!token) return
    const r = await fetch(API_ADMIN + '/productos', { headers: { Authorization: 'Bearer '+token } })
    if (r.ok) setProductos(await r.json())
  }

  const crear = async ()=>{
    const nombre = prompt('Nombre del producto')
    const precio = parseFloat(prompt('Precio'))
    await fetch(API_ADMIN + '/productos', { method:'POST', headers: {'Content-Type':'application/json', Authorization: 'Bearer '+token }, body: JSON.stringify({ nombre, precio, stock: 100 }) })
    fetchProductos()
  }

  return (
    <div style={{padding:20}}>
      <h1>Admin - Parcial Ventas</h1>
      {!token && (
        <form onSubmit={login} style={{display:'grid',gap:8,maxWidth:320}}>
          <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder='Contraseña' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
          <button>Iniciar sesión</button>
        </form>
      )}

      {token && (
        <div>
          <button onClick={crear}>Crear producto</button>
          <h2>Productos</h2>
          <ul>
            {productos.map(p=> <li key={p._id}>{p.nombre} - ${p.precio} <button onClick={async ()=>{ await fetch(API_ADMIN + '/productos?id=' + p._id, { method:'DELETE', headers:{ Authorization: 'Bearer '+token } }); fetchProductos() }}>Eliminar</button></li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
