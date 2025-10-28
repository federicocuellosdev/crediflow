import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  tags: string[];
}

interface RelatedArticlesProps {
  articles: Article[];
  onArticleClick: (id: string) => void;
}

export function RelatedArticles({ articles, onArticleClick }: RelatedArticlesProps) {
  return (
    <section className="bg-gray-50 py-12 my-12 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-center mb-8">Artículos relacionados</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((article, index) => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group cursor-pointer transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg"
              onClick={() => onArticleClick(article.id)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug">
                  {article.title}
                </h4>
                <div className="flex flex-wrap gap-1 mb-3">
                  {article.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="text-[#6E2CB2] text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                  Leer más
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}