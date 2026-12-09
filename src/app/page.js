import React, { Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import FeedCliente from '../components/FeedCliente';

export const revalidate = 300; 

export default async function Home() {
  let noticias = [];

  try {
    const querySnapshot = await getDocs(collection(db, "noticias"));
    
    const docs = querySnapshot.docs.map(docSnap => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        timestamp: data.timestamp?.toMillis ? data.timestamp.toMillis() : (data.timestamp || 0)
      };
    });

    // Truco infalible: Forzamos la serialización a JSON plano para que Next.js no rompa las URLs
    noticias = JSON.parse(JSON.stringify(docs));
    noticias.sort((a, b) => b.timestamp - a.timestamp);
    
  } catch (error) {
    console.error("Error obteniendo noticias en el servidor:", error);
  }

  return (
    <Suspense fallback={<div className="text-white text-center py-32 font-bold tracking-widest uppercase">Cargando coberturas...</div>}>
      <FeedCliente noticias={noticias} />
    </Suspense>
  );
}