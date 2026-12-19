import React from 'react';
import Link from 'next/link';

// Página 100% estática: cero lecturas a Firebase y cero consumo de Fast Origin Transfer en Vercel
export const metadata = {
  title: 'Política de Privacidad | Habitantes del Rock',
  description:
    'Política de privacidad, uso de cookies y publicidad de Google AdSense en Habitantes del Rock.',
  alternates: {
    canonical: 'https://www.habitantesdelrock.com/privacidad',
  },
};

export default function PoliticaPrivacidadPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12 w-full text-gray-300 leading-relaxed">
      {/* Encabezado */}
      <header className="mb-10 border-b border-gray-800 pb-6">
        <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded">
          Información Legal
        </span>
        <h1 className="text-3xl md:text-5xl text-white font-black uppercase tracking-tight mt-4">
          Política de Privacidad
        </h1>
        <p className="text-sm text-gray-400 mt-2">
          Última actualización: Diciembre de 2026 — Habitantes del Rock (habitantesdelrock.com)
        </p>
      </header>

      {/* Contenido principal */}
      <div className="space-y-8 bg-[#16161a] border border-gray-800 rounded-2xl p-6 md:p-10 shadow-xl">
        <section>
          <h2 className="text-xl text-white font-black uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-red-600 rounded"></span>
            1. Información general
          </h2>
          <p>
            En <strong>Habitantes del Rock</strong> (accesible desde{' '}
            <span className="text-white">https://www.habitantesdelrock.com</span>), la privacidad de
            nuestros lectores y radioescuchas es una prioridad. Este documento explica qué tipo de
            información se recopila y cómo se utiliza cuando navegas por nuestras reseñas, galerías
            fotográficas, transmisiones de radio y espacios de comunidad.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white font-black uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-red-600 rounded"></span>
            2. Uso de cookies y publicidad (Google AdSense)
          </h2>
          <p className="mb-3">
            Este sitio web utiliza <strong>Google AdSense</strong>, un servicio de publicidad
            proporcionado por Google LLC, para mostrar anuncios que ayudan a mantener operativo este
            medio independiente.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>
              Proveedores de terceros, incluido Google, utilizan cookies para mostrar anuncios
              basados en las visitas anteriores del usuario a este sitio web o a otros sitios de
              Internet.
            </li>
            <li>
              El uso de cookies de publicidad permite a Google y a sus socios mostrar anuncios
              relevantes a los usuarios en función de su navegación en Habitantes del Rock y en
              otros portales.
            </li>
            <li>
              Puedes inhabilitar la publicidad personalizada en cualquier momento accediendo a la{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 underline font-semibold"
              >
                Configuración de anuncios de Google
              </a>{' '}
              o visitando{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 underline font-semibold"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-white font-black uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-red-600 rounded"></span>
            3. Datos en el chat y servicios de terceros
          </h2>
          <p className="mb-3">
            Para ofrecer funciones interactivas y contenido multimedia, Habitantes del Rock integra
            servicios externos que operan bajo sus propias políticas de privacidad:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-300">
            <li>
              <strong>Chat en vivo y base de datos (Google Firebase):</strong> Al participar en el
              chat de la comunidad, el nombre o apodo y los mensajes que decidas enviar se muestran
              de forma pública. Te recomendamos no compartir datos personales sensibles en el chat.
            </li>
            <li>
              <strong>Reproductores y enlaces multimedia:</strong> Nuestras notas pueden incluir
              reproductores incrustados (como Spotify o transmisiones de radio en línea) que pueden
              registrar métricas técnicas estándar al reproducir contenido.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl text-white font-black uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-red-600 rounded"></span>
            4. Derechos del usuario y control de cookies
          </h2>
          <p>
            Puedes configurar tu navegador web para bloquear o eliminar las cookies en cualquier
            momento. Ten en cuenta que deshabilitar ciertas cookies podría afectar la visualización
            de algunos elementos interactivos del sitio.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white font-black uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-red-600 rounded"></span>
            5. Consentimiento y contacto
          </h2>
          <p>
            Al navegar y utilizar <strong>Habitantes del Rock</strong>, aceptas los términos
            descritos en esta Política de Privacidad. Si tienes dudas sobre el manejo de tu
            información o deseas solicitar la eliminación de algún mensaje publicado en nuestros
            espacios, puedes comunicarte con nosotros a través de nuestros canales oficiales de
            contacto y redes sociales enlazados en el sitio.
          </p>
        </section>
      </div>

      {/* Botón de regreso a la portada (sin prefetch para cuidar Vercel) */}
      <div className="mt-10 text-center">
        <Link
          href="/"
          prefetch={false}
          className="inline-block border border-red-600 text-red-500 hover:bg-red-600 hover:text-white font-bold uppercase tracking-widest text-xs py-3 px-8 rounded-full transition-colors"
        >
          Volver a la portada
        </Link>
      </div>
    </article>
  );
}