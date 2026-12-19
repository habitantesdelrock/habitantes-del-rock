import React, { Suspense } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import FeedCliente from '../components/FeedCliente';

// Caché de servidor (ISR): Vercel regenerará la portada máximo 1 vez por hora (24 veces/día en vez de 288)
export const revalidate = 3600;

/**
 * Limpia etiquetas HTML, entidades comunes y espacios extra,
 * devolviendo un extracto corto y ligero para las tarjetas de la portada.
 *
 * @param {string} extracto - Campo extracto original de Firestore.
 * @param {string} descripcion - Campo descripcion (HTML) usado solo como respaldo si no hay extracto.
 * @param {number} maxLength - Longitud máxima permitida en caracteres.
 * @returns {string} Texto plano recortado.
 */
function generarExtractoLigero(extracto, descripcion, maxLength = 180) {
  const textoBase =
    typeof extracto === 'string' && extracto.trim().length > 0
      ? extracto
      : typeof descripcion === 'string'
        ? descripcion
        : '';

  if (!textoBase) return '';

  // Eliminamos etiquetas HTML, entidades básicas y saltos de línea múltiples
  const textoLimpio = textoBase
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();

  if (textoLimpio.length <= maxLength) {
    return textoLimpio;
  }

  // Recortamos al límite evitando espacios sobrantes al final
  return `${textoLimpio.slice(0, maxLength).trimEnd()}...`;
}

/**
 * Normaliza el campo timestamp de Firestore a un número entero (milisegundos)
 * para ordenar de forma segura sin enviar objetos complejos al cliente.
 *
 * @param {any} rawTimestamp - Valor de timestamp proveniente del documento.
 * @returns {number} Timestamp en milisegundos.
 */
function normalizarTimestamp(rawTimestamp) {
  if (!rawTimestamp) return 0;
  if (typeof rawTimestamp.toMillis === 'function') {
    return rawTimestamp.toMillis();
  }
  if (typeof rawTimestamp.seconds === 'number') {
    return rawTimestamp.seconds * 1000;
  }
  const numero = Number(rawTimestamp);
  return Number.isFinite(numero) ? numero : 0;
}

export default async function Home() {
  let noticias = [];

  try {
    const querySnapshot = await getDocs(collection(db, 'noticias'));

    // DIETA EXTREMA DE DATOS:
    // Mapeamos únicamente los campos ligeros que realmente renderiza FeedCliente.
    // Excluimos por completo campos pesados: descripcion, contenido, galeria, spotifyLink, etc.
    noticias = querySnapshot.docs.map((docSnap) => {
      const data = docSnap.data() || {};

      return {
        id: docSnap.id,
        titulo: typeof data.titulo === 'string' ? data.titulo.trim() : '',
        categoria:
          typeof data.categoria === 'string' && data.categoria.trim()
            ? data.categoria.trim()
            : 'Inicio',
        imagen: typeof data.imagen === 'string' ? data.imagen.trim() : '',
        extracto: generarExtractoLigero(data.extracto, data.descripcion, 180),
        timestamp: normalizarTimestamp(data.timestamp),
      };
    });

    // Ordenamos de la nota más reciente a la más antigua
    noticias.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error('Error obteniendo noticias en el servidor:', error);
  }

  return (
    <Suspense
      fallback={
        <div className="text-white text-center py-32 font-bold tracking-widest uppercase">
          Cargando coberturas...
        </div>
      }
    >
      <FeedCliente noticias={noticias} />
    </Suspense>
  );
}