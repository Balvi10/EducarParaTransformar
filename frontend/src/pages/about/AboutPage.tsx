import React from 'react';
// Importamos el diseño moderno que creamos en la carpeta de la home
import QuienesSomos from '../home/components/QuienesSomosModerno';

/**
 * Página institucional "Quiénes Somos".
 * Despliega el nuevo diseño moderno con Bento Grid, Marquee y Timeline.
 */
export const AboutPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Acá se dibuja todo el diseño premium que trajimos de v0 */}
      <QuienesSomos />
    </div>
  );
};
