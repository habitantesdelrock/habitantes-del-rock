import React, { Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import FeedCliente from '../components/FeedCliente';

export const revalidate = 300; 

export default async function Home() {
  let noticias = [];

  try {
    const querySnapshot = await getDocs(collection(db, "noticias"));
    
    // SERIALIZACIÓN ESTRICTA: Pasamos solo texto plano para que Next.js no rompa las imágenes
    noticias = querySnapshot.docs.map(docSnap => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        titulo: data.titulo || '',
        categoria: data.categoria || 'Inicio',
        imagen: data.imagen || '',
        extracto: data.extracto || '',
        descripcion: data.descripcion || '',
        timestamp: data.timestamp?.toMillis ? data.timestamp.toMillis() : (data.timestamp || 0)
      };
    });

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