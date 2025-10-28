import image_c493c8afca5429f73c3f62b2a8d6d3aae55dbe06 from './assets/c493c8afca5429f73c3f62b2a8d6d3aae55dbe06.png';
import image_8062202800622918cff4ed7cc9d97a8e1ddc22d9 from './assets/8062202800622918cff4ed7cc9d97a8e1ddc22d9.png';
import image_50c894425fb5a14237b967597ad125b03f5535d3 from './assets/50c894425fb5a14237b967597ad125b03f5535d3.png';
import { useState } from "react";
import { BlogHeader } from "./components/BlogHeader";
import { BlogHero } from "./components/BlogHero";
import { CategoryTabs } from "./components/CategoryTabs";
import { ArticleCard } from "./components/ArticleCard";
import { ArticlePage } from "./components/ArticlePage";
import { FAQPage } from "./components/FAQPage";
import { MessageCircle, Instagram, Facebook } from "lucide-react";
import ReactGA from "react-ga4";

// Datos mock de artículos
const mockArticles = {
  "primer-paso": [
    {
      id: "primer-microcredito",
      title: "Cómo funcionan los microcréditos escalonados en Crediflow",
      excerpt: "Descubrí cómo los microcréditos escalonados te permiten crecer gradualmente, construyendo confianza financiera real sin sobreendeudarte.",
      image: image_50c894425fb5a14237b967597ad125b03f5535d3,
      category: "primer-paso",
      readTime: "4 min",
      tags: ["microcréditos", "escalonamiento", "crecimiento"]
    },
    {
      id: "requisitos-basicos",
      title: "Ventajas de completar tu primer pago: desbloqueá más crédito sin sorpresas",
      excerpt: "Tu primer pago es más que una fecha en el calendario: es la llave que abre nuevas oportunidades. Flowy te premia por cumplir.",
      image: image_8062202800622918cff4ed7cc9d97a8e1ddc22d9,
      category: "primer-paso",
      readTime: "3 min",
      tags: ["primer-pago", "beneficios", "score"]
    },
    {
      id: "lorem-ipsum",
      title: "Historias reales: del primer préstamo al segundo con Flowy",
      excerpt: "Detrás de cada microcrédito hay una historia real. Conocé cómo el crédito bien usado puede ser una herramienta de crecimiento.",
      image: image_c493c8afca5429f73c3f62b2a8d6d3aae55dbe06,
      category: "historias",
      readTime: "4 min",
      tags: ["historias", "testimonios", "casos-reales"]
    }
  ],
  "escala": [
    {
      id: "escalonamiento-inteligente",
      title: "Escalonamiento Inteligente: De €300 a €1,500",
      excerpt: "Aprende la estrategia de Flowy para escalar tus microcréditos de forma gradual y construir un historial crediticio sólido.",
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBoYXBweSUyMGZpbmFuY2lhbCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU3NTk2MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "escala",
      readTime: "7 min",
      tags: ["escalonamiento", "estrategia", "crecimiento"]
    }
  ],
  "consejos": [
    {
      id: "consejos-flowy-1",
      title: "5 Consejos Flowy para Usar tu Microcrédito",
      excerpt: "Los mejores tips de nuestra ardillita favorita para maximizar el impacto de tu inversión y hacer crecer tu negocio.",
      image: "https://images.unsplash.com/photo-1686581979256-a42a6fbde246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwc3F1aXJyZWwlMjBjYXJ0b29ufGVufDF8fHx8MTc1NzU5NjI3OXww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "consejos",
      readTime: "4 min",
      tags: ["consejos", "tips", "inversión"]
    }
  ],
  "historias": [
    {
      id: "historia-maria",
      title: "María y su Panadería: Una Historia que Inspira",
      excerpt: "Conocé cómo María transformó su pequeña panadería en un negocio próspero gracias a los microcréditos y los consejos de Flowy.",
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBoYXBweSUyMGZpbmFuY2lhbCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU3NTk2MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "historias",
      readTime: "6 min",
      tags: ["casos-reales", "panadería", "éxito"]
    }
  ],
  "faq": [
    {
      id: "preguntas-frecuentes",
      title: "Preguntas Frecuentes sobre Microcréditos",
      excerpt: "Flowy responde todas las dudas más comunes sobre microcréditos de forma clara y amigable.",
      image: image_50c894425fb5a14237b967597ad125b03f5535d3,
      category: "faq",
      readTime: "8 min",
      tags: ["preguntas", "dudas", "ayuda"]
    }
  ]
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("primer-paso");
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [showFAQ, setShowFAQ] = useState(false);

  const handleReadMore = (articleId: string) => {
    setSelectedArticle(articleId);
    setShowFAQ(false);
  };

  const handleBack = () => {
    setSelectedArticle(null);
    setShowFAQ(false);
  };

  const handleFAQClick = () => {
    setShowFAQ(true);
    setSelectedArticle(null);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setSelectedArticle(null);
    setShowFAQ(false);
  };

  const handleHomeClick = () => {
    setActiveCategory("primer-paso");
    setSelectedArticle(null);
    setShowFAQ(false);
  };

  // Si se seleccionó FAQs desde el menú, mostrar FAQPage
  if (showFAQ) {
    return (
      <FAQPage 
        onBack={handleBack} 
        onFAQClick={handleFAQClick}
        onCategoryChange={handleCategoryChange}
        onHomeClick={handleHomeClick}
      />
    );
  }

  // Si hay un artículo seleccionado, mostrar la página correspondiente
  if (selectedArticle) {
    // Si es el artículo de FAQs, mostrar FAQPage
    if (selectedArticle === 'preguntas-frecuentes') {
      return (
        <FAQPage 
          onBack={handleBack}
          onFAQClick={handleFAQClick}
          onCategoryChange={handleCategoryChange}
          onHomeClick={handleHomeClick}
        />
      );
    }
    // Para otros artículos, mostrar ArticlePage
    return (
      <ArticlePage 
        onBack={handleBack} 
        articleId={selectedArticle}
        onFAQClick={handleFAQClick}
        onCategoryChange={handleCategoryChange}
        onHomeClick={handleHomeClick}
      />
    );
  }

  const currentArticles = mockArticles[activeCategory as keyof typeof mockArticles] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <BlogHeader 
        onCategoryChange={handleCategoryChange}
        onFAQClick={handleFAQClick}
        onHomeClick={handleHomeClick}
        activeCategory={activeCategory}
      />
      <BlogHero />
      <CategoryTabs 
        activeCategory={activeCategory} 
        onCategoryChange={handleCategoryChange} 
      />
      
      {/* Lista de artículos */}
      <section className="py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <h2 className="text-center mb-2 text-xl sm:text-2xl">
              Artículos en esta categoría
            </h2>
            <p className="text-center text-gray-600 text-sm sm:text-base">
              Descubrí todo lo que Flowy tiene para enseñarte
            </p>
          </div>
          
          {currentArticles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {currentArticles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onReadMore={handleReadMore}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl sm:text-6xl mb-4">🌰</div>
              <h3 className="mb-2 text-lg sm:text-xl">¡Próximamente!</h3>
              <p className="text-gray-600 text-sm sm:text-base px-4">
                Flowy está preparando contenido increíble para esta categoría. 
                ¡Volvé pronto para más consejos!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer con CTA */}
      <footer className="py-12 sm:py-16 px-4 text-white bg-[#8417F1]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl">
            ¿Listo para dar el siguiente paso con Flowy?
          </h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90">
            Convierte tus sueños emprendedores en realidad con nuestros microcréditos diseñados para ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
            <button 
              onClick={() => ReactGA.event({ category: 'Blog', action: 'blog_solicitud_prestamo', label: 'Solicitud de préstamo' })}
              className="bg-[#FFCFAC] hover:bg-[#FFB57A] text-[#374151] px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg transition-colors text-sm sm:text-base">
              SOLICITA TU PRÉSTAMO
            </button>
            <button className="bg-transparent hover:bg-white/10 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg transition-colors border border-white text-sm sm:text-base">
              Habla con Flowy
            </button>
          </div>
          
          {/* Redes sociales */}
          <div className="flex justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <button className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-[180ms] ease-out hover:scale-[1.06] hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(255,255,255,0.4)]">
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-[180ms] ease-out hover:scale-[1.06] hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(255,255,255,0.4)]">
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-[180ms] ease-out hover:scale-[1.06] hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(255,255,255,0.4)]">
              <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          
          {/* Información legal */}
          <div className="text-xs text-white/70 leading-relaxed max-w-3xl mx-auto px-2">
            <p>
              Prestamista: AGILCRED FINANCIAL, S.L, sociedad de nacionalidad española, domiciliada en Calle Valentin sanz, 23 – PISO 2, Santa cruz de Tenerife, 38002, Tenerife, con Número de Identificación Fiscal (N.I.F.) B56505050. Su actividad no está sometida a la regulación y supervisión del Banco de España.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}