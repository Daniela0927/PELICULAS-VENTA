# Parcial Ventas - Paquete completo

Este ZIP contiene tres proyectos listos para desplegar en Vercel:
- backend/  -> API serverless (Vercel) con Express + JWT + MongoDB (Mongoose)
- cliente/  -> App React (móvil) conectada automáticamente al backend
- admin/    -> App React (escritorio) conectada automáticamente al backend

## Variables de entorno (agregar en Vercel)
- MONGO_URI: cadena de conexión a MongoDB Atlas (ejemplo en backend/.env.example)
- JWT_SECRET: clave secreta para firmar JWT

## Despliegue rápido en Vercel (sin ejecutar localmente)
1. Sube cada carpeta (`backend`, `cliente`, `admin`) como proyecto nuevo en Vercel.
2. En cada proyecto, en Settings -> Environment Variables añade las variables:
   - MONGO_URI  (valor real)
   - JWT_SECRET (valor real)
3. Despliega cada proyecto. El backend debe quedar en:
   https://api-parcialventas.vercel.app
   (o el dominio que uses; frontends están configurados para usar ese dominio por defecto)
4. Abre las URLs del cliente y admin en móvil / escritorio respectivamente.

## Usuarios de prueba (seed)
- Admin:  admin@demo.com  / 123456
- Cliente: cliente@demo.com / 123456

## Si quieres ejecutar localmente
- Recomendado: ejecutar local solo para pruebas. Ver instrucciones dentro de cada carpeta (README.md).
