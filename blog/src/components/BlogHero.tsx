import footerBackground from '../assets/0393eff83eca13ca643c48ccdf26ca11c3c02119.png';
import flowyImage from '../assets/e5dd974dc48d4976a886c40f7911658be91e9f39.png';
import { FloatingCoins } from './FloatingCoins';

export function BlogHero() {
  return (
    <section 
      className="relative py-12 sm:py-16 md:py-20 px-4 bg-cover bg-center bg-no-repeat overflow-hidden min-h-[300px] sm:min-h-[400px]"
      style={{
        backgroundImage: `url(${footerBackground})`
      }}
    >
      {/* Monedas flotantes */}
      <FloatingCoins />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-white lg:pt-8 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 hero-h1">
            Aprende con Flowy
          </h1>
          <p className="text-base sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90 hero-p pr-24 sm:pr-0">
            Una guía amigable para aprender la mejor manera de administrar tus finanzas con nuestros microcréditos
          </p>
        </div>
      </div>
      
      {/* Imagen de Flowy grande en el pie del banner */}
      <div className="absolute bottom-0 right-2 sm:right-4 lg:right-8 xl:right-16 z-20">
        <img
          src={flowyImage}
          alt="Flowy - Tu guía de microcréditos"
          className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 xl:w-80 xl:h-80 object-cover"
        />
      </div>
    </section>
  );
}