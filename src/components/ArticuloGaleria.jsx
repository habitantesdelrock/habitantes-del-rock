"use client";

import React, { useState } from 'react';

function ArticuloGaleria({ galeria }) {
  const [imagenExpandida, setImagenExpandida] = useState(null);

  if (!galeria || galeria.length === 0) return null;

  return (
    <div className="mt-16 mb-8">
      <h3 className="text-white font-black uppercase tracking-widest text-2xl mb-8 flex items-center gap-3">
        <span className="w-1.5 h-6 bg-red-600 rounded"></span>
        Cobertura Fotográfica
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {galeria.map((url, i) => (
          /* CSS BLINDADO: h-[200px] para forzar la altura y etiqueta <img> normal */
          <div 
            key={i} 
            className="relative w-full h-[150px] md:h-[200px] bg-[#16161a] rounded-xl overflow-hidden border border-gray-800 cursor-pointer group hover:border-red-600 transition-colors"
            onClick={() => setImagenExpandida(url)}
          >
            <img 
              src={url} 
              alt={`Fotografía ${i + 1}`} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            />
          </div>
        ))}
      </div>

      {/* MODAL PARA VER FOTO EN GRANDE */}
      {imagenExpandida && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setImagenExpandida(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-red-500 font-bold text-xl uppercase tracking-widest"
            onClick={() => setImagenExpandida(null)}
          >
            Cerrar [X]
          </button>
          <img 
            src={imagenExpandida} 
            alt="Fotografía expandida" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg border border-gray-800" 
          />
        </div>
      )}
    </div>
  );
}

export default ArticuloGaleria;