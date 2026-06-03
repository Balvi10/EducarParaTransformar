export const Hero = () => {
  // Cambiá '/hero.jpg' por el nombre exacto y la extensión de tu foto
  const imagenFondo = '/hero.jpg'; 

  return (
    <div 
      className="relative min-h-[440px] flex flex-col items-center justify-center text-center text-white px-4 bg-cover bg-center"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url(${imagenFondo})` 
      }}
    >
      {/* Contenido de texto centrado */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
          Formando el futuro de Resistencia
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90 drop-shadow-sm">
          Educación de calidad en niveles Inicial, Primario y Secundario
        </p>
        <button className="bg-white text-[#1e6091] font-semibold px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition-colors">
          INSCRIBITE AQUÍ →
        </button>
      </div>
    </div>
  );
};
