import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BreadcrumbBarProps {
  onBack: () => void;
  category: string;
  articleTitle: string;
}

export function BreadcrumbBar({ onBack, category, articleTitle }: BreadcrumbBarProps) {
  // Mapeo de categorías para mostrar nombres amigables
  const categoryNames: Record<string, string> = {
    'primer-paso': 'Tu primer paso',
    'escala': 'Escalá paso a paso',
    'consejos': 'Consejos flowy',
    'historias': 'Historias que inspiran',
    'faq': 'Preguntas frecuentes'
  };

  const categoryName = categoryNames[category] || category;

  return (
    <div className="bg-[#F7F7FB] border-t border-b border-[#EEF0F5] min-h-[3.5rem] py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center gap-2 sm:gap-4 h-full">
          {/* BackLink */}
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-1.5 sm:gap-2 text-[#374151] hover:text-[#6B2CF5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6B2CF5] focus-visible:outline-offset-2 focus-visible:rounded-sm flex-shrink-0"
          >
            <ChevronLeft className="w-4 h-4 -translate-y-px" />
            <span className="text-sm sm:text-base leading-6">Volver</span>
          </button>
          
          {/* Separador vertical - oculto en mobile si no hay espacio */}
          <div className="hidden md:block w-px h-5 bg-[#E8DFFC]"></div>
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden" aria-label="Breadcrumb">
            {/* Categoría (link) - oculto en mobile muy pequeño */}
            <button className="hidden sm:block text-sm sm:text-base leading-6 text-[#4B5563] hover:text-[#6B2CF5] transition-colors focus-visible:outline-2 focus-visible:outline-[#6B2CF5] focus-visible:outline-offset-2 focus-visible:rounded-sm whitespace-nowrap">
              {categoryName}
            </button>
            
            {/* Separador - oculto en mobile */}
            <ChevronRight className="hidden sm:block w-4 h-4 text-[#9CA3AF] flex-shrink-0" />
            
            {/* Artículo actual (sin link, truncado) */}
            <span className="text-sm sm:text-base leading-6 text-[#111827] truncate min-w-0">
              {articleTitle}
            </span>
          </nav>
        </div>
      </div>
    </div>
  );
}