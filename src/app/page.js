import React, { Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import FeedCliente from '../components/FeedCliente';

// 🔥 LA REGLA DE ORO: Vercel reconstruye la página entera en segundo plano cada 5 minutos (300 segundos).
// Si entran 100,000 personas en esos 5 minutos, Firebase solo registrará 1 sola lectura general.
export const revalidate = 300;

export default async function Home() {
  // 1. Hacemos la consulta UNA SOLA VEZ por ciclo de revalidación
  const q = collection(db, "noticias");
  const snapshot = await getDocs(q);
  const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  
  // 2. Ordenamos del más reciente al más antiguo
  docs.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // 3. Serializamos los datos: 
  // Next.js exige que la información que viaja del Servidor al Cliente sea texto plano, 
  // esto limpia cualquier objeto raro que envíe Firebase y evita pantallas rojas de error.
  const noticiasSerializadas = JSON.parse(JSON.stringify(docs));

  return (
    <Suspense fallback={<div className="text-white text-center py-32 font-bold tracking-widest uppercase">Cargando coberturas...</div>}>
      <FeedCliente noticias={noticiasSerializadas} />
    </Suspense>
  );
}