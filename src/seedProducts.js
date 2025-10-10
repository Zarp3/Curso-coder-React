
import 'dotenv/config'
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const products = [
  { title: 'Aurora Headset', price: 120, stock: 10, category: 'gear', description: 'Auriculares gaming de alta fidelidad', image: 'https://via.placeholder.com/400x300?text=Aurora+Headset' },
  { title: 'Nebula Mouse', price: 60, stock: 15, category: 'gear', description: 'Mouse ergonómico para largas sesiones', image: 'https://via.placeholder.com/400x300?text=Nebula+Mouse' },
  { title: 'Cable USB-C', price: 10, stock: 50, category: 'accessories', description: 'Cable rápido y resistente', image: 'https://via.placeholder.com/400x300?text=Cable+USB-C' },
  { title: 'Luna Keyboard', price: 90, stock: 8, category: 'gear', description: 'Teclado mecánico compacto', image: 'https://via.placeholder.com/400x300?text=Luna+Keyboard' },
  { title: 'Orbit Stand', price: 25, stock: 20, category: 'accessories', description: 'Soporte ajustable para notebooks', image: 'https://via.placeholder.com/400x300?text=Orbit+Stand' }
]

async function seed() {
  for (const p of products) {
    await addDoc(collection(db, 'products'), p)
    console.log('Added', p.title)
  }
  console.log('done')
}

seed().catch(console.error)
