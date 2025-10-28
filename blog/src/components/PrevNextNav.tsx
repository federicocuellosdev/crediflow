import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavArticle {
  id: string;
  title: string;
  category: string;
}

interface PrevNextNavProps {
  prevArticle?: NavArticle;
  nextArticle?: NavArticle;
  onNavigate: (id: string) => void;
}

export function PrevNextNav({ prevArticle, nextArticle, onNavigate }: PrevNextNavProps) {
  if (!prevArticle && !nextArticle) return null;

  return (
    <nav className="grid grid-cols-1 md:grid-cols-2 gap-4 my-12 pt-8 border-t border-gray-200">
      <div className="md:pr-4">
        {prevArticle && (
          <button
            onClick={() => onNavigate(prevArticle.id)}
            className="w-full text-left p-6 border border-gray-200 rounded-lg hover:border-[#6E2CB2] transition-colors group"
          >
            <div className="flex items-center gap-3 text-[#6E2CB2] text-sm font-medium mb-2">
              <ChevronLeft className="w-4 h-4" />
              <span>Artículo anterior</span>
            </div>
            <h4 className="text-gray-900 group-hover:text-[#6E2CB2] transition-colors">
              {prevArticle.title}
            </h4>
          </button>
        )}
      </div>
      <div className="md:pl-4">
        {nextArticle && (
          <button
            onClick={() => onNavigate(nextArticle.id)}
            className="w-full text-right p-6 border border-gray-200 rounded-lg hover:border-[#6E2CB2] transition-colors group"
          >
            <div className="flex items-center justify-end gap-3 text-[#6E2CB2] text-sm font-medium mb-2">
              <span>Siguiente artículo</span>
              <ChevronRight className="w-4 h-4" />
            </div>
            <h4 className="text-gray-900 group-hover:text-[#6E2CB2] transition-colors">
              {nextArticle.title}
            </h4>
          </button>
        )}
      </div>
    </nav>
  );
}