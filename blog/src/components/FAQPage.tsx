import { useState, useEffect } from 'react';
import { BlogHeader } from './BlogHeader';
import { BreadcrumbBar } from './BreadcrumbBar';
import { ArticleHero } from './ArticleHero';
import { Plus } from 'lucide-react';
import * as AccordionPrimitive from '@radix-ui/react-accordion@1.2.3';
import { cn } from './ui/utils';

interface FAQPageProps {
  onBack: () => void;
  onFAQClick?: () => void;
  onCategoryChange?: (category: string) => void;
  onHomeClick?: () => void;
}

const faqData = [
  {
    category: 'Sobre tu primer microcrédito',
    questions: [
      {
        question: '¿Qué requisitos debo cumplir para solicitar un microcrédito?',
        answer: (
          <div>
            Para solicitar tu microcrédito con Crediflow necesitas cumplir con estos requisitos básicos:
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li><strong>Residir en España</strong> y tener DNI o NIE en vigor</li>
              <li>Ser <strong>mayor de edad</strong></li>
              <li>Ser <strong>titular de una cuenta bancaria española</strong></li>
              <li><strong>NO figurar en fichero ASNEF</strong></li>
              <li>Poder identificarte con tu banco online mediante OpenBanking</li>
            </ul>
            <p className="mt-2">¡Simple, rápido y 100% online!</p>
          </div>
        )
      },
      {
        question: '¿De cuánto es el importe que puedo solicitar?',
        answer: 'Puedes solicitar desde 200€ hasta 400€. Elige el monto que mejor se adapte a tu necesidad actual y, con buen historial de pago, podrás acceder a mejores condiciones en el futuro.'
      },
      {
        question: '¿Cuáles son los plazos de pago disponibles?',
        answer: 'El plazo que puedes solicitar es desde 7 días hasta 45 días naturales. Tú eliges el plazo que mejor se ajuste a tu capacidad de pago desde el simulador en nuestra web.'
      },
      {
        question: '¿Cuáles son las ventajas de los microcréditos?',
        answer: (
          <div>
            Los micropréstamos de Crediflow están especialmente diseñados para situaciones donde necesitas liquidez rápida:
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li><strong>Proceso simplificado:</strong> Menos requisitos y trámites más rápidos que los préstamos bancarios tradicionales</li>
              <li><strong>Flexibilidad:</strong> Planes de pago adaptados a tus capacidades y necesidades</li>
              <li><strong>Accesibilidad:</strong> Ideal para quienes tienen dificultades con créditos tradicionales</li>
              <li><strong>Rapidez:</strong> Acreditación en 24-48 horas</li>
              <li><strong>Asesoría:</strong> Te acompañamos para la gestión efectiva de tu crédito</li>
            </ul>
          </div>
        )
      }
    ]
  },
  {
    category: 'Proceso de solicitud',
    questions: [
      {
        question: '¿Cómo puedo solicitar un microcrédito?',
        answer: (
          <div>
            Solicitar tu microcrédito es muy sencillo. Haz clic en <strong>"SOLICITA TU PRÉSTAMO"</strong> y sigue estos pasos:
            <div className="mt-3 space-y-2">
              <p><strong>Paso 1)</strong> Selecciona el monto y plazo que deseas, revisa el interés y el total a pagar</p>
              <p><strong>Paso 2)</strong> Ingresa tu DNI y crea una contraseña para tu área de clientes</p>
              <p><strong>Paso 3)</strong> Completa tus datos personales</p>
              <p><strong>Paso 4)</strong> Valídate con tu banco online mediante OpenBanking</p>
              <p><strong>Paso 5)</strong> Selecciona la cuenta bancaria donde quieres recibir tu crédito</p>
              <p><strong>¡Listo!</strong> Recibirás tu microcrédito en 24-48 horas</p>
            </div>
            <p className="mt-3">Luego podrás gestionar tus pagos desde tu <strong>área de clientes</strong> con tu usuario y contraseña.</p>
          </div>
        )
      },
      {
        question: '¿Cuánto tarda en acreditarse el dinero?',
        answer: 'En la mayoría de los casos, tu microcrédito se acredita entre 24 y 48 horas después de la aprobación. El tiempo puede variar según tu entidad bancaria.'
      },
      {
        question: '¿Cómo sé si mi solicitud fue aprobada?',
        answer: 'Te avisaremos por email y también podrás ver el estado de tu solicitud en cualquier momento desde tu panel de cliente. Mantente atento a tu bandeja de entrada.'
      }
    ]
  },
  {
    category: 'Montos, plazos y tasas',
    questions: [
      {
        question: '¿Cuáles son las tasas de interés?',
        answer: (
          <div className="space-y-3">
            <p>Las tasas varían según el plazo que selecciones:</p>
            <div>
              <p className="mt-2"><strong>Para plazos de 7 a 15 días:</strong></p>
              <ul className="list-disc ml-5 mt-1">
                <li>TIN: 677%</li>
                <li>TEM: 55,64%</li>
                <li>TAE: 21.657,30%</li>
              </ul>
            </div>
            <div>
              <p><strong>Para plazos de 16 a 45 días:</strong></p>
              <ul className="list-disc ml-5 mt-1">
                <li>TIN: 402%</li>
                <li>TEM: 33,04%</li>
                <li>TAE: 3.124,74%</li>
              </ul>
            </div>
            <div className="mt-3">
              <p><strong>Ejemplos prácticos:</strong></p>
              <p className="mt-1">• Si solicitas <strong>400€ a 45 días</strong>: pagarás 198€ de interés, total a devolver: <strong>598€</strong></p>
              <p>• Si solicitas <strong>400€ a 10 días</strong>: pagarás 74€ de interés, total a devolver: <strong>474€</strong></p>
            </div>
            <p className="mt-3">Toda la información la verás clara y detallada antes de confirmar tu solicitud.</p>
          </div>
        )
      },
      {
        question: '¿Puedo ver el costo total antes de solicitar?',
        answer: '¡Por supuesto! Nuestro simulador en la web te muestra de forma clara y transparente: el importe a solicitar, el plazo, los intereses, las tasas (TIN, TEM, TAE) y el importe total a devolver. Todo visible antes de confirmar tu solicitud.'
      }
    ]
  },
  {
    category: 'Pagos y devoluciones',
    questions: [
      {
        question: '¿Cómo puedo pagar mi préstamo?',
        answer: 'Desde tu área de clientes podrás realizar el pago de forma sencilla. Solo ingresa con tu usuario y contraseña, y sigue las instrucciones para completar el pago en la fecha de vencimiento acordada. Sin filas ni complicaciones.'
      },
      {
        question: '¿Puedo pagar antes del vencimiento?',
        answer: 'Sí. Puedes pagar anticipadamente tu préstamo desde tu área de clientes. Esto puede ayudarte a reducir el costo total y mejorar tu historial para futuras solicitudes.'
      },
      {
        question: '¿Qué sucede si no pago a tiempo?',
        answer: (
          <div className="space-y-3">
            <p>En caso de impago, se aplicará una <strong>penalización por mora desde el primer día</strong> después de la fecha de vencimiento:</p>
            <p><strong>Si el plazo es de 7 a 15 días:</strong> 1,85% diario sobre el principal impagado</p>
            <p><strong>Si el plazo es de 16 a 45 días:</strong> 1,10% diario sobre el principal impagado</p>
            <p className="mt-2"><strong>Ejemplo:</strong> Si solicitaste 400€ a 45 días (total a pagar: 598€) y te demoras 7 días, el interés moratorio será de 47,63€ adicionales, sumando un total de <strong>646,08€</strong>.</p>
            <p className="mt-2">Si tienes dificultades para pagar, <strong>contáctanos antes del vencimiento</strong>. Podemos buscar alternativas como el aplazamiento de tu deuda (con costo adicional, pero sin mora).</p>
          </div>
        )
      },
      {
        question: '¿Qué es el aplazamiento de deuda?',
        answer: 'El aplazamiento te permite extender el plazo de vencimiento de tu deuda. Tiene un costo adicional y no cancela la deuda, solo pospone la fecha de pago y detiene la generación de intereses moratorios. Si necesitas esta opción, nuestro equipo te contactará para gestionarlo.'
      },
      {
        question: '¿Qué pasa si tengo una deuda vencida?',
        answer: (
          <div>
            Para gestionar tu deuda serás contactado por nuestro equipo de recupero y/o empresas especializadas en manejo de deuda, como <strong>NUAMI</strong> (<a href="https://nuamils.com/" target="_blank" rel="noopener noreferrer" className="text-[#2EC9C3] hover:underline">nuamils.com</a>) y <strong>Más Cobranzas</strong>. Te acompañaremos para encontrar una solución.
          </div>
        )
      }
    ]
  },
  {
    category: 'Seguridad y transparencia',
    questions: [
      {
        question: '¿Es seguro solicitar un préstamo online?',
        answer: 'Absolutamente seguro. Utilizamos las más avanzadas herramientas de encriptación de datos de nivel bancario para proteger tu información personal y financiera. Nunca compartimos tus datos sin autorización.'
      },
      {
        question: '¿Qué es el fichero ASNEF y por qué no puedo estar en él?',
        answer: 'ASNEF es un fichero de morosos donde aparecen personas con impagos o deudas pendientes. Para garantizar operaciones responsables y proteger tanto a clientes como a la empresa, no podemos aprobar solicitudes de personas que figuren en ASNEF.'
      },
      {
        question: '¿Cómo evito estafas en nombre de Crediflow?',
        answer: 'Flow\'y te recuerda: solo te escribimos desde dominios oficiales (@crediflow.es) y jamás te pedimos contraseñas ni datos bancarios por email, SMS o llamadas. Ante cualquier duda, contáctanos directamente a través de nuestros canales oficiales.'
      },
      {
        question: '¿Quién es el prestamista?',
        answer: 'El prestamista es AGILCRED FINANCIAL, S.L., sociedad española con domicilio en Calle Valentin Sanz, 23 – Piso 2, Santa Cruz de Tenerife, 38002, con NIF B56505050. Su actividad no está sometida a la regulación y supervisión del Banco de España.'
      }
    ]
  },
  {
    category: 'Tu cuenta y soporte',
    questions: [
      {
        question: '¿Puedo modificar mis datos personales?',
        answer: 'Sí. Desde tu área de clientes puedes actualizar tus datos de contacto y bancarios en cualquier momento de forma segura y sencilla.'
      },
      {
        question: 'Olvidé mi contraseña, ¿cómo la recupero?',
        answer: 'Ingresa a la página de inicio de sesión y selecciona "Olvidé mi contraseña". Te enviaremos un enlace a tu correo para crear una nueva. Si no llega, revisa tu carpeta de spam o promociones.'
      },
      {
        question: '¿Cuál es el horario de atención al cliente?',
        answer: 'Nuestro equipo está disponible para ayudarte de Lunes a Viernes de 10:00 a 20:00 horas y Sábados de 10:00 a 13:00 horas. ¡Estamos aquí para acompañarte!'
      }
    ]
  }
];

export function FAQPage({ 
  onBack, 
  onFAQClick, 
  onCategoryChange, 
  onHomeClick 
}: FAQPageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    // Scroll to top cuando se monta el componente
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLocalFAQClick = () => {
    // Ya estamos en FAQs, hacer scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <BlogHeader 
          onFAQClick={onFAQClick || handleLocalFAQClick}
          onCategoryChange={onCategoryChange}
          onHomeClick={onHomeClick || onBack}
        />
        
        {/* Breadcrumb bar debajo del header */}
        <BreadcrumbBar 
          onBack={onBack}
          category="faq"
          articleTitle="Preguntas Frecuentes"
        />
      </div>

      {/* Hero del artículo */}
      <ArticleHero width="full-bleed" />

      {/* Contenido principal */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Encabezado */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-gray-900 mb-2 sm:mb-3 text-2xl sm:text-3xl">Preguntas Frecuentes</h1>
          <p className="text-gray-600 text-base sm:text-lg">
            Flowy responde con claridad tus dudas sobre microcréditos rápidos. Más confianza, menos fricción.
          </p>
        </div>

        {/* FAQs por categoría */}
        <div className="space-y-6 sm:space-y-8">
          {faqData.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {/* Título de categoría */}
              <h2 
                className="text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4 px-1"
                style={{ color: '#2EC9C3' }}
              >
                {section.category}
              </h2>

              {/* Accordion de preguntas */}
              <AccordionPrimitive.Root type="single" collapsible className="space-y-2">
                {section.questions.map((faq, faqIndex) => (
                  <AccordionPrimitive.Item 
                    key={faqIndex} 
                    value={`item-${sectionIndex}-${faqIndex}`}
                    className="bg-white rounded-lg sm:rounded-xl border border-gray-200 overflow-hidden hover:border-[#2EC9C3]/30 transition-colors hover:bg-[#FAFCFC]"
                  >
                    <AccordionPrimitive.Header className="flex">
                      <AccordionPrimitive.Trigger 
                        className="flex flex-1 items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 text-left outline-none group"
                      >
                        <span className="text-gray-900 pr-2 sm:pr-4 text-sm sm:text-base">{faq.question}</span>
                        <Plus 
                          className="shrink-0 text-[#00A58E] transition-transform duration-300 group-data-[state=open]:rotate-45" 
                          size={20}
                          strokeWidth={2.5}
                        />
                      </AccordionPrimitive.Trigger>
                    </AccordionPrimitive.Header>
                    <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 text-gray-600 leading-relaxed text-sm sm:text-base">
                        {typeof faq.answer === 'string' ? (
                          <p>{faq.answer}</p>
                        ) : (
                          faq.answer
                        )}
                      </div>
                    </AccordionPrimitive.Content>
                  </AccordionPrimitive.Item>
                ))}
              </AccordionPrimitive.Root>
            </div>
          ))}
        </div>

        {/* CTA Final */}
        <div 
          className="mt-12 sm:mt-16 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6"
          style={{
            background: 'linear-gradient(135deg, #2EC9C3, #00A58E)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
          }}
        >
          <div className="text-white text-center sm:text-left">
            <p className="text-base sm:text-lg mb-1">¿Todavía tienes dudas?</p>
            <p className="text-sm text-white/90">
              Habla con Flowy y resuelve tus consultas al instante
            </p>
          </div>
          <button 
            className="bg-white/20 hover:bg-white/30 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg border border-white/30 transition-all hover:-translate-y-0.5 whitespace-nowrap text-sm sm:text-base w-full sm:w-auto"
          >
            Solicitar ahora →
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 sm:mt-16 py-12 sm:py-16 px-4 text-white bg-[#8417F1]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-3 sm:mb-4 text-xl sm:text-2xl">
            ¿Listo para dar el siguiente paso con Flowy?
          </h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90">
            Convierte tus sueños emprendedores en realidad con nuestros microcréditos diseñados para ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
            <button className="bg-[#FFCFAC] hover:bg-[#FFB57A] text-[#374151] px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg transition-colors text-sm sm:text-base">
              SOLICITA TU PRÉSTAMO
            </button>
            <button className="bg-transparent hover:bg-white/10 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg transition-colors border border-white text-sm sm:text-base">
              Habla con Flowy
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
