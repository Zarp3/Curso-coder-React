
# React E-commerce Vite (Proyecto completo)

Proyecto SPA de e-commerce creado con **React + Vite** y **Firebase Firestore**.

## ¿Qué incluye?
- Estructura completa de componentes (ItemList, ItemDetail, Cart, Checkout)
- Context para manejo del carrito (CartContext)
- Conexión a Firestore (archivo `src/firebase.js` con variables de entorno)
- Script `src/seedProducts.js` para poblar la colección `products` con ejemplos
- `.env.example` con las variables necesarias para Firebase
- Estilos básicos en `src/styles.css`

## Cómo usarlo (local)
1. Copiar `.env.example` a `.env.local` y completar las credenciales de Firebase.
2. Instalar dependencias: `npm install`
3. Iniciar en modo desarrollo: `npm run dev`
4. (Opcional) Poblar la colección `products`: `npm run seed` (requiere variables de entorno)

## Notas
- Si prefieres Bootstrap o Material UI puedo adaptar los estilos.

