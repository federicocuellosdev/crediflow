import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  category: string;
  articleTitle: string;
}

export function Breadcrumb({ category, articleTitle }: BreadcrumbProps) {
  const categoryNames: Record<string, string> = {
    'primer-paso': 'Tu primer paso',
    'escala': 'Escalá paso a paso',
    'consejos': "Consejos Flowy",
    'historias': 'Historias que inspiran',
    'faq': 'Preguntas frecuentes'
  };

  return (
    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
      <a href="/" className="hover:text-[#6E2CB2] transition-colors">
        Blog
      </a>
      <ChevronRight className="w-4 h-4" />
      <a href={`#${category}`} className="hover:text-[#6E2CB2] transition-colors">
        {categoryNames[category] || category}
      </a>
      <ChevronRight className="w-4 h-4" />
      <span className="text-gray-800 truncate">{articleTitle}</span>
    </nav>
  );
}