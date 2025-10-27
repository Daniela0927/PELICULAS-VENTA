import React, { useState } from 'react'
const API_BASE = 'https://api-parcialventas.vercel.app/api/cliente'

function isMobile() {
  if (typeof window === 'undefined') return false
  return window.innerWidth <= 768
}

export default function App(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(null)
  const [productos, setProductos] = useState([])

  if (!isMobile()) return <div style={{padding:20}}>Esta aplicación solo está disponible en móvil.</div>

  const login = async (e)=>{
    e.preventDefault()
    const r = await fetch(API_BASE + '/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) })
    if (r.ok) { const d = await r.json(); setToken(d.token); fetchProductos() } else alert('Error de login')
  }

  const fetchProductos = async ()=>{
    const r = await fetch('https://api-parcialventas.vercel.app/api/admin/productos')
    if (r.ok) setProductos(await r.json())
  }

  const comprar = async ()=>{
    if (!token) return alert('Inicia sesión')
    const items = productos.slice(0,1).map(p=> ({ productId: p._id, nombre: p.nombre, cantidad: 1, precio: p.precio }))
    await fetch(API_BASE + '/ventas', { method:'POST', headers:{ 'Content-Type':'application/json', Authorization: 'Bearer '+token }, body: JSON.stringify({ items, total: items.reduce((s,i)=>s+i.precio*i.cantidad,0) }) })
    alert('Compra realizada (demo)')
  }

  return (
    <div style={{padding:20}}>
      <h1>Cliente - Parcial Ventas (móvil)</h1>
      {!token && (
        <form onSubmit={login} style={{display:'grid',gap:8,maxWidth:320}}>
          <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder='Contraseña' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
          <button>Iniciar sesión</button>
        </form>
      )}

      {token && (
        <div>
          <h2>Productos</h2>
          <ul>
            {productos.map(p=> <li key={p._id}>{p.nombre} - ${p.precio}</li>)}
          </ul>
          <button onClick={comprar}>Comprar demo (1 item)</button>
        </div>
      )}
    </div>
  )
}
