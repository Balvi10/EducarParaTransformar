import React from 'react';
import Homepage from './components/InicioModerno'; // <-- Importamos tu nuevo inicio moderno
import { MessageCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="relative">
      {/* 
        Colocamos el componente nuevo que ya trae el Hero, la Galería bento, 
        el Contacto y los Testimonios premium integrados desde v0.
      */}
      <Homepage />

      {/* Mantenemos tu Floating Action Button (FAB) original de WhatsApp */}
      <a
        href="https://wa.me/5493624000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-12 h-12 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-40 cursor-pointer"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
    </div>
  );
};
