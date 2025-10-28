import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Breadcrumb } from './Breadcrumb';
import { BreadcrumbBar } from './BreadcrumbBar';
import { CategoryChip } from './CategoryChip';
import { MetaRow } from './MetaRow';
import { TableOfContents } from './TableOfContents';
import { InfoBox } from './InfoBox';
import { TipBox } from './TipBox';
import { WarnBox } from './WarnBox';
import { Stepper } from './Stepper';
import { Checklist } from './Checklist';
import { CTABandeau } from './CTABandeau';
import { ArticleFAQ } from './ArticleFAQ';
import { AuthorCard } from './AuthorCard';
import { RelatedArticles } from './RelatedArticles';
import { PrevNextNav } from './PrevNextNav';
import { ReadingProgress } from './ReadingProgress';
import { ShareButtons } from './ShareButtons';
import { BlogHeader } from './BlogHeader';
import { ArticleHero } from './ArticleHero';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ReactGA from 'react-ga4';
import { trackMetaEvent } from '../lib/meta';

interface ArticlePageProps {
  onBack: () => void;
  articleId?: string;
  onFAQClick?: () => void;
  onCategoryChange?: (category: string) => void;
  onHomeClick?: () => void;
}

export function ArticlePage({
  onBack,
  articleId = 'primer-microcredito',
  onFAQClick,
  onCategoryChange,
  onHomeClick
}: ArticlePageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const scrollRevealRef = useScrollReveal(0.2, 80);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Artículo 1: Cómo funcionan los microcréditos escalonados
  const article1Content = {
    title: 'Cómo funcionan los microcréditos escalonados en Crediflow',
    category: 'primer-paso',
    tocItems: [
      { id: 'que-son', title: '¿Qué son los microcréditos escalonados?', level: 2 },
      { id: 'ventajas', title: 'Ventajas de este sistema', level: 2 },
      { id: 'paso-a-paso', title: 'Paso a paso', level: 2 },
      { id: 'cierre', title: 'Cierre', level: 2 }
    ],
    stepsData: [
      {
        title: 'Solicitá tu primer préstamo online',
        description: 'Completá el formulario en nuestra plataforma de forma rápida y sencilla.'
      },
      {
        title: 'Recibí el dinero en tu cuenta',
        description: 'Una vez aprobado, transferimos el monto directamente a tu cuenta bancaria.'
      },
      {
        title: 'Pagá en tiempo y forma',
        description: 'Cumplí con tus pagos para construir un historial crediticio sólido.'
      },
      {
        title: 'Desbloqueá el siguiente préstamo y seguí creciendo',
        description: 'Accedé a montos mayores con mejores condiciones.'
      }
    ],
    checklistItems: [
      'Te permite construir confianza financiera real',
      'Evita deudas grandes de golpe',
      'Te da control total sobre tu ritmo de crecimiento'
    ]
  };

  // Artículo 2: Ventajas de completar tu primer pago
  const article2Content = {
    title: 'Ventajas de completar tu primer pago: desbloqueá más crédito sin sorpresas',
    category: 'primer-paso',
    tocItems: [
      { id: 'que-pasa', title: '¿Qué pasa cuando cumplís?', level: 2 },
      { id: 'beneficio-real', title: 'Beneficio real', level: 2 },
      { id: 'cierre', title: 'Cierre', level: 2 }
    ],
    benefitsList: [
      'Montos más altos',
      'Tasas más convenientes',
      'Plazos flexibles adaptados a ti'
    ]
  };

  // Artículo 3: Historias reales
  const article3Content = {
    title: 'Historias reales: del primer préstamo al segundo con Flow\'y',
    category: 'historias',
    tocItems: [
      { id: 'mariana', title: 'Mariana — Diseñadora freelance', level: 2 },
      { id: 'pablo', title: 'Pablo — Repartidor', level: 2 },
      { id: 'cierre', title: 'Cierre', level: 2 }
    ]
  };

  // Seleccionar contenido según el artículo
  const currentArticle = articleId === 'lorem-ipsum' 
    ? article3Content 
    : articleId === 'requisitos-basicos' 
      ? article2Content 
      : article1Content;

  const faqItems = [
    {
      question: '¿Cuánto tiempo tarda la aprobación?',
      answer: 'La mayoría de las solicitudes se aprueban en menos de 24 horas. En algunos casos puede tardar hasta 48 horas si necesitamos verificar información adicional.'
    },
    {
      question: '¿Qué documentos necesito?',
      answer: 'Solo necesitas tu DNI, un comprobante de ingresos (puede ser informal) y datos básicos de tu emprendimiento. No pedimos garantías ni avales.'
    },
    {
      question: '¿Puedo solicitar otro microcrédito después?',
      answer: 'Sí, una vez que hayas pagado al menos el 50% de tu primer microcrédito y tengas buen historial de pagos, puedes solicitar uno mayor.'
    }
  ];

  const relatedArticles = [
    {
      id: 'primer-microcredito',
      title: 'Cómo funcionan los microcréditos escalonados en Crediflow',
      excerpt: 'Descubrí cómo los microcréditos escalonados te permiten crecer gradualmente.',
      image: 'https://images.unsplash.com/photo-1621052093618-6c073630f2b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcXVpcnJlbCUyMGZpbmFuY2lhbCUyMG1vbmV5fGVufDF8fHx8MTc1NzU5NjI4MHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'primer-paso',
      tags: ['microcréditos', 'escalonamiento']
    },
    {
      id: 'requisitos-basicos',
      title: 'Ventajas de completar tu primer pago: desbloqueá más crédito sin sorpresas',
      excerpt: 'Flow\'y te premia por cumplir, no te castiga por usar el crédito.',
      image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBoYXBweSUyMGZpbmFuY2lhbCUyMHN1Y2Nlc3N8ZW58MXx8fHwxNzU3NTk2MjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'primer-paso',
      tags: ['primer-pago', 'beneficios']
    },
    {
      id: 'lorem-ipsum',
      title: 'Historias reales: del primer préstamo al segundo con Flow\'y',
      excerpt: 'Conocé cómo Mariana y Pablo progresaron con microcréditos escalonados.',
      image: 'https://images.unsplash.com/photo-1686581979256-a42a6fbde246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwc3F1aXJyZWwlMjBjYXJ0b29ufGVufDF8fHx8MTc1NzU5NjI3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'historias',
      tags: ['historias', 'testimonios']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <ReadingProgress />
      
      {/* Header principal con menú */}
      <div className="sticky top-0 z-50">
        <BlogHeader 
          onFAQClick={onFAQClick}
          onCategoryChange={onCategoryChange}
          onHomeClick={onHomeClick || onBack}
        />
        {/* Breadcrumb bar debajo del header */}
        <BreadcrumbBar 
          onBack={onBack}
          category={currentArticle.category}
          articleTitle={currentArticle.title}
        />
      </div>

      {/* Hero del artículo */}
      <ArticleHero width="full-bleed" />

      {/* Contenido del artículo */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Layout de 2 columnas: Contenido + TOC */}
        <div className="flex gap-8 relative">
          {/* Contenido principal */}
          <div className="flex-1 max-w-[840px]" ref={scrollRevealRef}>
            <div className="prose prose-base max-w-none leading-7">
              
              {articleId === 'lorem-ipsum' ? (
                // Artículo 3: Historias reales
                <>
                  <div className="article-block">
                    <h2>Introducción</h2>
                    <p>
                      Detrás de cada microcrédito hay una historia real. En Crediflow creemos que el crédito bien usado puede ser una herramienta de crecimiento personal y profesional.
                    </p>
                  </div>

                  <div className="article-block">
                    <TipBox title="Flowy te cuenta">
                      <p>Más del 60 % de nuestros usuarios repite su segundo préstamo dentro de los primeros seis meses, fortaleciendo su historial financiero.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="mariana">Mariana — Diseñadora freelance</h2>
                    <p>
                      Mariana necesitaba reparar su compu para seguir trabajando. Pidió su primer préstamo, lo pagó en fecha y obtuvo un monto mayor. Hoy amplió su estudio y sumó nuevos clientes.
                    </p>
                    <blockquote className="border-l-4 border-[#FFCFAC] pl-4 italic my-4 text-gray-700">
                      "Sentí que Flowy me acompañaba, no que me medía."
                    </blockquote>
                  </div>

                  <div className="article-block">
                    <h2 id="pablo">Pablo — Repartidor</h2>
                    <p>
                      Pablo usó su primer préstamo para comprar una moto usada. Pagó sin demoras y accedió a un segundo crédito para equipamiento.
                    </p>
                    <blockquote className="border-l-4 border-[#FFCFAC] pl-4 italic my-4 text-gray-700">
                      "Flowy me dio libertad para seguir trabajando sin depender de nadie."
                    </blockquote>
                  </div>

                  <div className="article-block">
                    <TipBox title="Tip Flowy">
                      <p>Cumplir con tu primer préstamo no solo abre nuevas puertas: también mejora tu reputación digital. Es tu carta de presentación ante el sistema financiero.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="cierre">Cierre</h2>
                    <p>
                      Historias como las de Mariana y Pablo demuestran que los microcréditos escalonados no son solo una ayuda: son una forma de progresar.
                    </p>
                    <p>
                      👉 Conocé tu próximo paso con Flowy y empezá a escribir tu historia.
                    </p>
                  </div>

                  <div className="article-block">
                    <CTABandeau
onAction={() => { ReactGA.event({ category: 'Blog', action: 'blog_solicitud_prestamo', label: 'Solicitud de préstamo' }); trackMetaEvent('blog_solicitud_prestamo'); }}
                    />
                  </div>
                </>
              ) : articleId === 'requisitos-basicos' ? (
                // Artículo 2: Ventajas de completar tu primer pago
                <>
                  <div className="article-block">
                    <h2>Introducción</h2>
                    <p>
                      Tu primer pago es más que una fecha en el calendario: es la llave que abre nuevas oportunidades. Flowy te premia por cumplir, no te castiga por usar el crédito.
                    </p>
                  </div>

                  <div className="article-block">
                    <TipBox title="Flowy te cuenta">
                      <p>Los usuarios que pagan su primer préstamo a tiempo mejoran su score interno en un promedio del 25 %, accediendo a mejores condiciones automáticamente.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="que-pasa">¿Qué pasa cuando cumplís?</h2>
                    <p>
                      El sistema reconoce tu compromiso. En cuanto pagás el primer préstamo, tu perfil sube de nivel y accedés a:
                    </p>
                    <Checklist items={article2Content.benefitsList} />
                  </div>

                  <div className="article-block">
                    <h2 id="beneficio-real">Beneficio real</h2>
                    <p>
                      Cumplir te permite planificar con confianza. Usá tu segundo préstamo para invertir, mejorar tu equipo o cubrir un imprevisto sin estrés.
                    </p>
                  </div>

                  <div className="article-block">
                    <TipBox title="Tip Flowy">
                      <p>Si sabes que la fecha se te complica, avisa antes. Te acompañamos para que no pierdas los beneficios de tu historial positivo.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="cierre">Cierre</h2>
                    <p>
                      Cada pago puntual habla de tu responsabilidad.
                    </p>
                    <p>
                      👉 Completá tu primer pago y desbloqueá tu próximo crédito Flowy. Crecer nunca fue tan claro.
                    </p>
                  </div>

                  <div className="article-block">
                    <CTABandeau
                      title="¿Listo para empezar con Flowy?"
                      description="Completá tu primer pago y desbloqueá nuevas oportunidades de crédito."
                      buttonText="SOLICITA TU PRÉSTAMO"
                      onAction={() => { ReactGA.event({ category: 'Blog', action: 'blog_solicitud_prestamo', label: 'Solicitud de préstamo' }); trackMetaEvent('blog_solicitud_prestamo'); }}
                    />
                  </div>
                </>
              ) : (
                // Artículo 1: Cómo funcionan los microcréditos escalonados
                <>
                  <div className="article-block">
                    <h2>Introducción</h2>
                    <p>
                      Pedir un préstamo no debería sentirse como un salto al vacío. Flowy nació para acompañarte con claridad, paso a paso, en tu camino financiero. Los microcréditos escalonados son una forma moderna y responsable de acceder a crédito sin sobreendeudarte.
                    </p>
                  </div>

                  <div className="article-block">
                    <TipBox title="Flowy te cuenta">
                      <p>El 80 % de los usuarios que completan su primer préstamo en tiempo y forma acceden a un monto mayor en menos de tres meses.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="que-son">¿Qué son los microcréditos escalonados?</h2>
                    <p>
                      Son préstamos pequeños que crecen contigo. Empiezas con un monto base, y cada vez que cumples con el pago, liberas un nuevo nivel de crédito con mejores condiciones.
                    </p>
                    <p>
                      Crediflow registra tu comportamiento y te recompensa por cumplir, no por endeudarte.
                    </p>
                  </div>

                  <div className="article-block">
                    <h2 id="ventajas">Ventajas de este sistema</h2>
                    <Checklist items={article1Content.checklistItems} />
                  </div>

                  <div className="article-block">
                    <h2 id="paso-a-paso">Paso a paso:</h2>
                    <Stepper steps={article1Content.stepsData} />
                  </div>

                  <div className="article-block">
                    <TipBox title="Tip Flowy">
                      <p>Programá recordatorios o activá el débito automático para mantener tu historial impecable.</p>
                    </TipBox>
                  </div>

                  <div className="article-block">
                    <h2 id="cierre">Cierre</h2>
                    <p>
                      Tu crédito crece cuando cumples. Así de simple.
                    </p>
                    <p>
                      👉 ¿Listo para tu primer paso? Iniciá tu préstamo con Flowy y descubrí lo fácil que es avanzar.
                    </p>
                  </div>

                  <div className="article-block">
                    <CTABandeau
                      title="¿Listo para dar el primer paso con Flowy?"
                      description="Descubre lo fácil que es avanzar con microcréditos escalonados diseñados para ti."
                      buttonText="SOLICITA TU PRÉSTAMO"
                      onAction={() => { ReactGA.event({ category: 'Blog', action: 'blog_solicitud_prestamo', label: 'Solicitud de préstamo' }); trackMetaEvent('blog_solicitud_prestamo'); }}
                    />
                  </div>
                </>
              )}

              <div className="article-block">
                <ArticleFAQ items={faqItems} />
              </div>

              <div className="article-block">
                <AuthorCard
                  author={{
                    name: 'Equipo Flowy',
                    bio: 'Somos un equipo apasionado por ayudar a emprendedores a hacer realidad sus sueños a través de microcréditos accesibles y consejos prácticos.',
                    avatar: 'https://images.unsplash.com/photo-1686581979256-a42a6fbde246?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxjdXRlJTIwc3F1aXJyZWwlMjBjYXJ0b29ufGVufDF8fHx8MTc1NzU5NjI3OXww&ixlib=rb-4.1.0&q=80&w=200'
                  }}
                  articleTitle={currentArticle.title}
                />
              </div>

              <div className="article-block">
                <PrevNextNav
                  prevArticle={
                    articleId === 'lorem-ipsum'
                      ? {
                          id: 'requisitos-basicos',
                          title: 'Ventajas de completar tu primer pago: desbloqueá más crédito sin sorpresas',
                          category: 'primer-paso'
                        }
                      : articleId === 'requisitos-basicos' 
                        ? {
                            id: 'primer-microcredito',
                            title: 'Cómo funcionan los microcréditos escalonados en Crediflow',
                            category: 'primer-paso'
                          }
                        : {
                            id: 'lorem-ipsum',
                            title: 'Historias reales: del primer préstamo al segundo con Flow\'y',
                            category: 'historias'
                          }
                  }
                  nextArticle={
                    articleId === 'primer-microcredito'
                      ? {
                          id: 'requisitos-basicos',
                          title: 'Ventajas de completar tu primer pago: desbloqueá más crédito sin sorpresas',
                          category: 'primer-paso'
                        }
                      : articleId === 'requisitos-basicos'
                        ? {
                            id: 'lorem-ipsum',
                            title: 'Historias reales: del primer préstamo al segundo con Flow\'y',
                            category: 'historias'
                          }
                        : {
                            id: 'escalonamiento-inteligente',
                            title: 'Escalonamiento Inteligente: De €300 a €1,500',
                            category: 'escala'
                          }
                  }
                  onNavigate={(id) => console.log('Navigate to:', id)}
                />
              </div>
            </div>
          </div>

          {/* TOC - Solo visible en desktop */}
          <div className="hidden lg:block w-[280px] flex-shrink-0">
            <TableOfContents items={currentArticle.tocItems} />
          </div>
        </div>

        <RelatedArticles
          articles={relatedArticles}
          onArticleClick={(id) => console.log('Navigate to article:', id)}
        />
      </main>
    </div>
  );
}